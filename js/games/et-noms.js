/* Mini-jeu « Les drapeaux de l'étang » (6e · demi-droite graduée, parties II et III).
   Quatre drapeaux sont plantés sur des graduations : l'élève glisse chaque nombre sur son drapeau (un nombre est en trop).
   Les nombres mélangent écritures à virgule et fractions. Série de 6 étangs, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { SYST, en, ecr, libres, phrasePas } = MJ.Grad;
  const NB = 4;
  /* mixte : les graduations se lisent aussi bien en fraction qu'avec une virgule */
  const GENS = [[SYST.entier], [SYST.dixieme], [SYST.quart, 4], [SYST.demi, 2], [SYST.tiersF, 3, true], [SYST.cinquiemeF, 5]];

  function tirage(g) {
    const [f, den, seul] = g, S = f(), L = libres(S);
    let P;   // quatre drapeaux jamais côte à côte
    do P = shuffle(L).slice(0, NB).sort((a, b) => a - b); while (P.some((x, i) => i && x - P[i - 1] < 2));
    const intrus = pick(L.filter(i => !P.includes(i)));
    const carte = i => ({ i, html: ecr(en(S, i), den && (seul || rand(0, 1)) ? den : 0) });
    return { S: { ...S, den: seul ? den : undefined }, P, cartes: shuffle([...P, intrus].map(carte)) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'et-stage', titre: 'Les drapeaux de l’étang', bouton: '🚩 Planter les drapeaux', unite: ['étang complété', 'étangs complétés'], titreFin: 'Tous les drapeaux ont leur nombre !',
      regles: ['Le vent a emporté les nombres ! <strong>Glisse chaque nombre sur son drapeau</strong> (ou touche un nombre, puis un drapeau). Un nombre est en trop.', 'Une fraction et un nombre à virgule peuvent repérer un point sur la même demi-droite.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const { S, P, cartes } = tirage(sac.pop());
        let choisi = null, essais = 0, fini = false;
        const mis = P.map(() => null);
        const z = MJ.Mare.zone(art), cadre = h('div', { class: 'et-cadre' }, z.el);
        const drap = P.map((i, j) => {
          const d = h('button', { class: `et-drapeau ${j % 2 ? 'et-haut' : ''}`, type: 'button', 'aria-label': `Drapeau ${j + 1}`, style: `left:${art.mareX(S, i) / 6.4}%`, onclick: () => {
            if (fini) return;
            if (choisi != null) poser(choisi, j); else if (mis[j] != null) { mis[j] = null; maj(); }
          } }, h('span', {}));
          cadre.append(d);
          return d;
        });
        const bts = cartes.map((c, k) => {
          const b = h('button', { class: 'et-carte', type: 'button', html: c.html });
          glisser(b, { cibles: () => drap, poser: d => poser(k, drap.indexOf(d)), toucher: () => { if (!fini && !b.disabled) { choisi = choisi === k ? null : k; maj(); } } });
          return b;
        });
        const go = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => valider() }, '✔ Valider');
        function poser(k, j) {
          if (fini || k == null || bts[k].disabled) return;
          mis[j] = k; choisi = null; sound('pop'); maj();
        }
        function maj() {
          drap.forEach((d, j) => { d.classList.remove('et-ok', 'et-ko'); d.classList.toggle('et-vide', mis[j] == null); d.firstChild.innerHTML = mis[j] == null ? '?' : cartes[mis[j]].html; });
          bts.forEach((b, k) => { b.disabled = mis.includes(k); b.classList.toggle('et-choisi', k === choisi); });
          go.disabled = mis.includes(null);
        }
        function valider() {
          if (fini || api.fini()) return;
          const justes = P.map((i, j) => cartes[mis[j]].i === i), ok = justes.every(Boolean);
          if (!ok && !essais++) {
            api.essai(`${phrasePas(S)} Les drapeaux rouges sont à refaire.`);
            justes.forEach((x, j) => { if (!x) mis[j] = null; }); maj();
            justes.forEach((x, j) => drap[j].classList.add(x ? 'et-ok' : 'et-ko'));
            return;
          }
          fini = true;
          P.forEach((i, j) => { mis[j] = cartes.findIndex(c => c.i === i); });
          maj(); go.remove(); banque.remove();
          drap.forEach((d, j) => d.classList.add(justes[j] ? 'et-ok' : 'et-corrige'));
          if (ok) api.bon(phrasePas(S)); else api.faux(`${phrasePas(S)} Voici les bons nombres.`);
          api.continuer();
        }
        const banque = h('div', { class: 'et-cartes' }, bts);
        api.info.textContent = 'Glisse chaque nombre sur son drapeau.';
        api.stage.innerHTML = '';
        api.stage.append(cadre, banque, h('div', { class: 'et-bas' }, go));
        z.montrer({ ...S, vises: [] });
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['et-noms'] = mount;
  Object.assign(MJ.GAMES['et-noms'], { tirage, GENS });   // pour les vérifications
})(window.MJ);
