/* Mini-jeu « La balance du chercheur d’or » (3e · équations, partie II : premier degré).
   Une balance en équilibre porte des sacs de x kg et des poids : ax + b = cx + d.
   À chaque étape, choisis l'opération à faire des DEUX côtés, jusqu'à isoler un seul sac.
   La balance et l'équation se transforment à chaque étape. Jeu de réflexion : 8 pesées, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { nb } = MJ.Aff;
  const { bin } = MJ.Dist;

  const texte = E => `${bin(E.a, E.b)} = ${bin(E.c, E.d)}`;
  const fx = c => bin(c, 0);

  function epreuve(n) {
    const s = rand(2, 8);
    if (n < 2) { const a = rand(2, 5), b = rand(1, 9); return { a, b, c: 0, d: a * s + b, s }; }
    if (n < 4) { const c = rand(1, 3), a = c + rand(2, 3), d = (a - c) * s; return { a, b: 0, c, d, s }; }
    const c = rand(1, 3), a = c + rand(2, 4), b = rand(1, 9), d = (a - c) * s + b;
    return Math.random() < .3 ? { a: c, b: d, c: a, d: b, s } : { a, b, c, d, s };   // parfois l'inconnue s'isole à droite
  }

  /* Opérations possibles : { nom, faire(E) } */
  const retirerX = k => ({ nom: `Retirer ${fx(k)}`, faire: E => ({ ...E, a: E.a - k, c: E.c - k }) });
  const retirerN = k => ({ nom: `Retirer ${k}`, faire: E => ({ ...E, b: E.b - k, d: E.d - k }) });
  const ajouterN = k => ({ nom: `Ajouter ${k}`, faire: E => ({ ...E, b: E.b + k, d: E.d + k }) });
  const diviser = k => ({ nom: `Diviser par ${k}`, div: k, faire: E => ({ ...E, a: E.a / k, b: E.b / k, c: E.c / k, d: E.d / k }) });

  /* Bonnes opérations de l'étape, et pièges */
  function choixEtape(E) {
    const mx = Math.min(E.a, E.c), mn = Math.min(E.b, E.d), coef = Math.max(E.a, E.c), nombre = Math.max(E.b, E.d);
    const bons = [], pieges = [];
    // les sacs restent d'un côté et les nombres de l'autre : on retire le plus petit de chaque
    if (mx > 0) bons.push(retirerX(mx));
    if (mn > 0) bons.push(retirerN(mn));
    if (!bons.length) { bons.push(diviser(coef)); pieges.push(retirerN(coef), diviser(coef + 1), ajouterN(coef)); if (nombre / 2 !== coef && nombre % 2 === 0 && coef !== 2) pieges.push(diviser(2)); }
    else { if (mn > 0) pieges.push(ajouterN(mn)); if (mx > 0) pieges.push(retirerN(mx + (mx === mn ? 10 : 0))); pieges.push(diviser(coef)); if (coef !== mn) pieges.push(retirerN(coef)); }
    const vus = new Set(bons.map(b => b.nom));
    return { bons, pieges: shuffle(pieges).filter(p => !vus.has(p.nom) && vus.add(p.nom)).slice(0, 4 - bons.length) };
  }
  const entier = E => [E.a, E.b, E.c, E.d].every(Number.isInteger);
  function pourquoi(E, op) {
    const F = op.faire(E);
    if (op.div && !entier(F)) return `Diviser par ${op.div} donnerait des nombres qui ne tombent pas juste. ${Math.min(E.a, E.c) > 0 || Math.min(E.b, E.d) > 0 ? 'Retire d’abord ce qui gêne.' : `Il y a ${Math.max(E.a, E.c)} sacs : partage en ${Math.max(E.a, E.c)}.`}`;
    if (op.div) return `On peut le faire, mais il reste encore des termes à retirer : commence par eux.`;
    return `On obtient ${texte(F)} : l’équilibre est gardé, mais on n’avance pas vers x tout seul.`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.West.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 pesées sans chrono
      scoreId, backHref, classe: 'fw-balance', titre: 'La balance du chercheur d’or', bouton: '⚖️ Peser !',
      consigne: 'Choisis l’opération à faire des deux côtés pour isoler x.', unite: ['sac pesé', 'sacs pesés'],
      regles: ['La balance est en équilibre. Chaque sac d’or pèse x kg : trouve la masse d’un sac.',
        'À chaque étape, choisis ce qu’on fait <strong>des deux côtés</strong> : retirer des sacs, retirer des kilos, ou partager en parts égales.'],
      tour(api) {
        let E = epreuve(n++), rates = 0, fini = false;
        const depart = texte(E);
        const dessin = h('div', { class: 'fw-dessin' }), lignes = h('ol', { class: 'fw-lignes', 'aria-live': 'polite' }), zone = h('div', { class: 'fw-ops' }), question = h('p', { class: 'fw-q' }, 'Des deux côtés, on va…');
        const afficher = () => { dessin.innerHTML = art.balance({ sacs: E.a, poids: E.b }, { sacs: E.c, poids: E.d }); };
        const ajouter = note => lignes.append(h('li', {}, h('span', {}, texte(E)), note ? h('small', {}, note) : null));

        const etape = () => {
          const { bons, pieges } = choixEtape(E);
          zone.innerHTML = '';
          shuffle([...bons, ...pieges]).forEach(op => {
            const bt = h('button', { class: 'fo-rep fw-op', type: 'button' }, op.nom);
            bt.addEventListener('click', () => {
              if (fini || api.fini() || bt.disabled) return;
              if (!bons.includes(op)) {
                bt.disabled = true; bt.classList.add('fo-mauvais');
                if (++rates === 1) { api.essai(pourquoi(E, op)); return; }
                fini = true; zone.innerHTML = ''; question.remove();
                while (!(E.a + E.c === 1 && (E.a ? E.b === 0 : E.d === 0))) { const o = choixEtape(E).bons[0]; E = o.faire(E); ajouter(`${o.nom} des deux côtés`); }
                afficher();
                api.faux(`Lis la suite des étapes : ${depart} donne x = ${nb(E.s)}.`); api.continuer(); return;
              }
              E = op.faire(E); sound('pop'); ajouter(`${op.nom} des deux côtés`); afficher();
              if (E.a + E.c === 1 && (E.a ? E.b === 0 : E.d === 0)) {
                fini = true; zone.innerHTML = ''; question.remove();
                api.bon(`Un sac pèse ${nb(E.s)} kg : x = ${nb(E.s)}.`); api.continuer(); return;
              }
              api.info.textContent = 'Bien joué, l’équilibre est gardé. Et maintenant ?';
              etape();
            });
            zone.append(bt);
          });
        };
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fw-deux' }, dessin, h('div', { class: 'fw-cahier' }, h('img', { src: art.img.orpailleur, alt: '' }), lignes)), question, zone);
        afficher(); ajouter(); etape();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fw-balance'] = mount;
})(window.MJ);
