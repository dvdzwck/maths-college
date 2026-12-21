/* Mini-jeu « Le rendez-vous des agents » (3e · arithmétique, partie IV : résoudre des problèmes).
   Une mission en deux temps : reconnaître le type de problème (partager → diviseur commun ; phénomènes qui se répètent
   → multiple commun), puis choisir la bonne réponse. Nombres simples, pour calculer de tête.
   Jeu de réflexion : 6 missions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { pgcd, ppcm } = MJ.Arith;
    const COUPLES_DIV = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [5, 7]];
    const COUPLES_MULT = [[4, 6], [6, 8], [6, 9], [10, 15], [4, 10], [8, 12], [9, 12], [6, 10], [12, 18], [15, 20], [8, 10], [5, 7]];
    const MISSIONS = [
      () => { const g = pick([3, 4, 5, 6, 7, 8, 9, 12]), [m, n] = pick(COUPLES_DIV), a = g * m, b = g * n;
        return { type: 'div', img: art.img.mallette, texte: `L’agence a ${a} badges et ${b} stylos-caméras. Elle prépare le plus grand nombre possible de <strong>mallettes identiques</strong>, en utilisant tout.<br>Combien de mallettes ?`, bon: g, faux: [g * 2, m, n, a + b, pgcd(a, b) > 2 ? g / 2 : g + 1], why: `Le plus grand diviseur commun de ${a} et ${b} est ${g} : ${g} mallettes de ${m} badges et ${n} stylos.` }; },
      () => { const g = pick([3, 4, 5, 6, 7, 8, 9]), [m, n] = pick(COUPLES_DIV), a = g * m, b = g * n;
        return { type: 'div', img: art.img.mallette, texte: `${a} agents et ${b} détectives forment le plus grand nombre possible d’<strong>équipes identiques</strong>, sans personne de côté.<br>Combien d’agents par équipe ?`, bon: m, faux: [g, n, m + 1, a - b > 0 ? a - b : m + 2], why: `Le plus grand diviseur commun de ${a} et ${b} est ${g} : ${g} équipes de ${m} agents et ${n} détectives.` }; },
      () => { const g = pick([2, 3, 4, 5, 6]), [m, n] = pick(COUPLES_DIV), a = g * m, b = g * n;
        return { type: 'div', img: art.img.detective, texte: `Le sol de la salle secrète mesure ${a} m sur ${b} m. On le couvre de <strong>dalles carrées identiques</strong>, les plus grandes possibles, sans découpe.<br>Côté d’une dalle, en m ?`, bon: g, faux: [g * 2, m, n, a * b], why: `Le plus grand diviseur commun de ${a} et ${b} est ${g} : des dalles de ${g} m de côté.` }; },
      () => { const [a, b] = pick(COUPLES_MULT);
        return { type: 'mult', img: art.img.talkie, texte: `Le talkie de Léa bipe toutes les ${a} min, celui de Sam toutes les ${b} min. Ils <strong>bipent ensemble</strong> à 8 h.<br>Dans combien de minutes biperont-ils de nouveau ensemble ?`, bon: ppcm(a, b), faux: [a * b, a + b, pgcd(a, b), ppcm(a, b) * 2], why: `Multiples de ${a} : ${[1, 2, 3, 4].map(k => k * a).join(', ')}… ; de ${b} : ${[1, 2, 3].map(k => k * b).join(', ')}… Le plus petit multiple commun est ${ppcm(a, b)}.` }; },
      () => { const [a, b] = pick(COUPLES_MULT);
        return { type: 'mult', img: art.img.satellite, texte: `Un satellite espion passe au-dessus de l’agence tous les ${a} jours, un autre tous les ${b} jours. Ils sont <strong>passés ensemble</strong> aujourd’hui.<br>Dans combien de jours repasseront-ils ensemble ?`, bon: ppcm(a, b), faux: [a * b, a + b, pgcd(a, b), ppcm(a, b) + a], why: `Le plus petit multiple commun de ${a} et ${b} est ${ppcm(a, b)}.` }; },
      () => { const [a, b] = pick([[12, 8], [18, 12], [20, 8], [24, 16], [15, 10], [12, 9], [10, 4], [9, 6]]), m = ppcm(a, b);
        return { type: 'mult', img: art.img.detectiveEnfant, texte: `Le décodeur a deux roues dentées : ${a} dents et ${b} dents. Les marques sont <strong>en contact</strong> au départ.<br>Après combien de dents seront-elles de nouveau en contact ?`, bon: m, faux: [a * b, a + b, pgcd(a, b), m * 2], why: `Le plus petit multiple commun de ${a} et ${b} est ${m} : la grande roue fait ${m / a} tour${m / a > 1 ? 's' : ''}.` }; }
    ];
    let sac = [];

    return MJ.Agents.jeu(root, {
      serie: 6,   // jeu de réflexion : 6 missions sans chrono
      scoreId, backHref, classe: 'ag-rdv', titre: 'Le rendez-vous des agents', bouton: '📡 Première mission',
      consigne: 'Reconnais le type de problème, puis choisis la réponse.', unite: ['mission réussie', 'missions réussies'],
      regles: ['Chaque mission se résout en deux temps. D’abord, reconnais le problème : <strong>partager</strong> en paquets identiques (on cherche un diviseur commun) ou des <strong>événements qui se répètent</strong> (on cherche un multiple commun) ?',
        'Ensuite, choisis la bonne réponse. Les nombres sont petits : calcule de tête !'],
      tour(api) {
        if (!sac.length) sac = shuffle(MISSIONS);
        const M = sac.pop()();
        let erreurType = false;
        const carte = h('div', { class: 'ag-mission' }, h('img', { src: M.img, alt: '', class: 'ag-mission-img' }), h('p', { html: M.texte }));
        const etape = h('div', { class: 'ag-etape' });
        const typeBon = M.type === 'div' ? 'diviseur commun' : 'multiple commun';
        const etape1 = MJ.Agents.choix([
          { html: '✂️ Partage : un <b>diviseur commun</b>', bon: M.type === 'div' },
          { html: '🔁 Répétition : un <b>multiple commun</b>', bon: M.type === 'mult' }
        ], bon => {
          if (api.fini()) return;
          erreurType = !bon;
          MJ.U.sound(bon ? 'good' : 'bad');
          api.info.innerHTML = bon ? `<strong>Oui :</strong> on cherche un ${typeBon}. À toi de calculer !` : `<strong>Non :</strong> ici, on cherche un ${typeBon}. Calcule maintenant la réponse.`;
          const reponses = [{ html: String(M.bon), bon: true }, ...shuffle([...new Set(M.faux.filter(x => Number.isInteger(x) && x > 0 && x !== M.bon))]).slice(0, 3).map(x => ({ html: String(x), bon: false }))];
          etape.append(h('p', { class: 'ag-etape-q' }, 'Et la réponse ?'), MJ.Agents.choix(reponses, ok => {
            if (api.fini()) return;
            if (ok && !erreurType) { api.bon(M.why); api.plus(2200, () => this.tour(api)); }
            else { api.faux((ok ? 'Bonne réponse, mais le type de problème était faux. ' : '') + M.why); api.plus(3600, () => this.tour(api)); }
          }));
        }, 'ag-type');
        etape.append(h('p', { class: 'ag-etape-q' }, 'Quel type de problème ?'), etape1);
        api.stage.innerHTML = '';
        api.stage.append(carte, etape);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.rendezvous = mount;
})(window.MJ);
