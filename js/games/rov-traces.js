/* Mini-jeu « Les traces dans le sable » (4e · Algorithmique, partie II : construire des figures avec une boucle).
   Une figure est tracée dans le sable : quel programme l'a dessinée ? Trois vrais scripts, dont deux avec une erreur classique
   (angle intérieur au lieu de l'angle extérieur, mauvais nombre de répétitions, longueurs échangées).
   Le programme choisi est exécuté sur la carte. Série de 8 figures, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const POLY = [[3, 'un triangle équilatéral'], [4, 'un carré'], [5, 'un pentagone régulier'], [6, 'un hexagone régulier'], [8, 'un octogone régulier']];

  /* { nom, pas, bon: script, faux: [[script, explication]…], why } */
  function figure(type) {
    const { av, g, d, rp } = MJ.Dnb;
    if (type === 'poly') {
      const [n, nom] = pick(POLY), L = n > 5 ? 50 : 100, a = 360 / n, P = (k, x, l = L) => [rp(k, av(l), d(x))];
      return { nom, pas: 50, bon: P(n, a), why: `${n} côtés égaux, et on tourne de 360 ÷ ${n} = ${a}°.`,
        faux: [n === 4 ? [P(4, 45), 'Avec 45°, il ne tourne pas assez : la figure ne se ferme pas.'] : [P(n, 180 - a), `${180 - a}° est l’angle intérieur : il faut tourner de l’angle extérieur.`], [P(n - 1, a), `Avec ${n - 1} répétitions, il manque un côté.`]] };
    }
    if (type === 'rect') {
      const a = pick([100, 150]), b = 50, R = (x, y, k = 2) => [rp(k, av(x), d(90), av(y), d(90))];
      return { nom: 'un rectangle', pas: 50, bon: R(a, b), why: `Deux fois : ${a} pas, un virage, ${b} pas, un virage.`, faux: [[R(b, a), 'Il avance d’abord vers la droite : regarde le premier côté.'], [R(a, b, 1), 'Avec une seule répétition, on ne trace que deux côtés.']] };
    }
    if (type === 'escalier') {
      const n = rand(3, 4), M = (k, s, t) => [rp(k, av(50), s(90), av(50), t(90))];
      return { nom: 'un escalier', pas: 50, bon: M(n, g, d), why: `${n} marches, et les deux virages vont dans des sens contraires.`, faux: [[M(n - 1, g, d), `Compte les marches : il y en a ${n}.`], [M(n, d, g), 'Avec ces virages, l’escalier descend.']] };
    }
    if (type === 'losange') {
      const L = 100, Z = (a, b) => [rp(2, av(L), d(a), av(L), d(b))];
      return { nom: 'un losange avec un angle de 60°', pas: 50, bon: Z(120, 60), why: 'À l’angle de 60°, on tourne de 180 − 60 = 120° ; à l’angle de 120°, on tourne de 60°.', faux: [[Z(90, 90), 'Avec des virages de 90°, on trace un carré.'], [Z(60, 120), 'Il commence par le mauvais virage : regarde le deuxième sommet.']] };
    }
    const n = pick([6, 8]), c = 50, carre = rp(4, av(c), d(90)), F = (k, a) => [rp(k, carre, d(a))];
    return { nom: `une rosace de ${n} carrés`, pas: 50, bon: F(n, 360 / n), why: `${n} carrés répartis sur un tour : 360 ÷ ${n} = ${360 / n}°.`, faux: [[F(4, 90), 'Ce programme trace seulement 4 carrés.'], [F(n, 180 / n), 'Il ne fait qu’un demi-tour : la rosace n’est pas complète.']] };
  }
  const ORDRE = ['poly', 'rect', 'poly', 'escalier', 'poly', 'losange', 'poly', 'rosace'];

  function mount(root, { scoreId, backHref }) {
    let n = 0, deja = new Set();
    const stop = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rj-stage rov-stage', titre: 'Les traces dans le sable', bouton: '🔎 Suivre les traces', titreFin: 'Toutes les traces sont expliquées !', unite: ['trace expliquée', 'traces expliquées'],
      consigne: 'Quel programme a tracé cette figure ?',
      regles: ['Sillon a laissé des traces dans le sable. Trouve le <strong>programme</strong> qui a dessiné la figure.', 'Il part du point rouge et regarde vers la droite. Un carreau mesure <strong>50 pas</strong>. Rappel : pour un polygone régulier, il tourne de 360 ÷ nombre de côtés.'],
      tour(api) {
        MJ.Robot._stopAnims();
        const S = MJ.Scr;
        if (n % 8 === 0) deja = new Set();
        let F; for (let i = 0; i < 30; i++) { F = figure(ORDRE[n % 8]); if (!deja.has(F.nom)) break; }
        deja.add(F.nom); n++;
        const E = S.executer(F.bon), traits = E.traits, vue = h('div', { class: 'rov-vue rov-petite' });
        const tous = [traits, ...F.faux.map(f => S.executer(f[0]).traits)], de = MJ.Dnb.cadre(tous, F.pas);
        const dessiner = () => { vue.innerHTML = MJ.Mars.carte({ de, pas: F.pas, marge: 4, traits, classeTrait: 'rov-modele', depart: { x: 0, y: 0 }, lutin: { x: 0, y: 0, d: 90 }, taille: Math.max(de[1] - de[0], de[3] - de[2]) / 420, label: `Trace dans le sable : ${F.nom}` }); };
        const essayer = (blocs, cl) => { dessiner(); vue.classList.remove('rov-juste', 'rov-rate'); vue.classList.add(cl); const X = S.executer(blocs); MJ.Robot.animer(vue.querySelector('svg'), X.etats, { vitesse: Math.max(2.5, X.etats.length / 5) }); };
        const reps = shuffle([{ blocs: F.bon, bon: true }, ...F.faux.map(([blocs, indice]) => ({ blocs, bon: false, indice }))]).map(r => ({ ...r, html: S.script(r.blocs) }));
        const R = MJ.Explo.essais(api, reps, { classe: 'rov-scripts-choix', pourquoi: `C’est ${F.nom}. ${F.why}`, rate: i => essayer(reps[i].blocs, 'rov-rate'), fin: () => essayer(F.bon, 'rov-juste') });
        api.stage.replaceChildren(vue, R.el);
        dessiner();
      }
    });
    return () => { stop(); MJ.Robot._stopAnims(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rov-traces'] = mount;
})(window.MJ);
