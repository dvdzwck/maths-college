/* Mini-jeu « Les nids de la couveuse » (3e · chapitre 16, partie II). Jeu de réflexion : 6 couvées sans chrono.
   Trois nids portent un volume exact (36π cm³…), quatre œufs ronds portent un rayon ou un diamètre. L'élève glisse chaque œuf
   dans le nid qui a son volume ; un œuf est en trop. Pièges : diamètre pris pour le rayon, demi-boule prise pour une boule. */
(function (MJ) {
  const { h, pick, shuffle, sound, glisser, frac } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { boule, fmt, pi } = MJ.Sol;
    /* r : rayon ; V : coefficient de π (texte et HTML) ; demi : demi-boule ; px : taille du dessin */
    const O = (r, V, o = {}) => ({ r, demi: false, px: 24 + r * 5, cle: String(V), html: Array.isArray(V) ? `${frac(V[0], V[1])}π` : pi(V), ...o });
    const OEUFS = { r1: O(1, [4, 3]), r15: O(1.5, 4.5), r2: O(2, [32, 3]), r3: O(3, 36), r6: O(6, 288), d3: O(3, 18, { demi: true }), d6: O(6, 144, { demi: true }) };
    /* Couvées : chaque groupe réunit des œufs que l'on confond facilement */
    const COUVEES = [['r3', 'r15', 'd3', 'r1'], ['r3', 'r6', 'd3', 'r2'], ['r6', 'r3', 'd6', 'r1'], ['r1', 'r2', 'r3', 'r15'], ['r6', 'd6', 'd3', 'r3'], ['r15', 'r3', 'r2', 'r6'], ['d3', 'd6', 'r1', 'r15']];
    const calcul = e => { const c = e.r ** 3; return `rayon ${fmt(e.r)} cm : ${fmt(e.r)}³ = ${fmt(c)}, puis × 4 ÷ 3${e.demi ? ' et ÷ 2' : ''} → ${e.html} cm³`; };
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'dn-stage dn-couveuse', titre: 'Les nids de la couveuse', bouton: '🥚 Ouvrir la couveuse',
      consigne: 'Glisse chaque œuf dans le nid qui porte son volume. Un œuf est en trop.', unite: ['couvée réussie', 'couvées réussies'], titreFin: 'Toutes les couvées sont au chaud !',
      regles: ['Les œufs du parc sont des <strong>boules</strong> (ou des demi-boules). Calcule leur volume : V = 4/3 × π × r³.', 'Attention : certains œufs sont donnés avec leur <strong>diamètre</strong> ! Il y a trois nids et quatre œufs.'],
      tour(api) {
        if (!sac.length) sac = shuffle(COUVEES);
        const tour = () => this.tour(api), oeufs = shuffle(sac.pop()).map((id, i) => ({ ...OEUFS[id], i, diam: !OEUFS[id].demi && Math.random() < .5 }));
        const cote = e => (e.diam ? { d: `${fmt(2 * e.r)} cm` } : { r: `${fmt(e.r)} cm` });
        const nids = shuffle(oeufs).slice(0, 3);
        let fait = false, choisi = null;
        const dessin = (e, px) => boule({ ...cote(e), px: px || e.px, demi: e.demi, taches: true });
        const els = nids.map(n => h('button', { class: 'dn-nid', type: 'button', 'aria-label': 'Nid' }));
        const boutons = oeufs.map(e => h('div', { class: 'dn-oeuf', tabindex: 0, role: 'button', 'aria-label': `Œuf : ${e.demi ? 'demi-boule' : 'boule'}, ${e.diam ? `diamètre ${fmt(2 * e.r)}` : `rayon ${fmt(e.r)}`} cm`, html: dessin(e) + `<small>${e.demi ? 'demi-boule, rayon' : e.diam ? 'boule, diamètre' : 'boule, rayon'} ${fmt(e.diam ? 2 * e.r : e.r)} cm</small>` }));
        const contenu = [null, null, null];
        const ok = h('button', { class: 'btn', type: 'button', disabled: true, onclick: valider }, '🐣 Couver !');
        function maj() {
          els.forEach((el, k) => { const e = contenu[k]; el.innerHTML = `<span class="dn-creux">${e ? dessin(e, 30) : '<i>pose un œuf</i>'}</span><b>${nids[k].html} cm³</b>`; el.classList.toggle('plein', !!e); });
          boutons.forEach((b, i) => { b.classList.toggle('dn-parti', contenu.includes(oeufs[i])); b.classList.toggle('dn-choisi', choisi === oeufs[i]); });
          ok.disabled = fait || contenu.some(e => !e);
        }
        function poser(e, k) { if (fait) return; const j = contenu.indexOf(e); if (j >= 0) contenu[j] = null; contenu[k] = e; choisi = null; sound('pop'); maj(); }
        oeufs.forEach((e, i) => glisser(boutons[i], { cibles: () => els, poser: el => poser(e, els.indexOf(el)), toucher: () => { if (fait || contenu.includes(e)) return; choisi = choisi === e ? null : e; maj(); } }));
        els.forEach((el, k) => el.addEventListener('click', () => { if (fait) return; if (choisi) poser(choisi, k); else if (contenu[k]) { contenu[k] = null; maj(); } }));
        function valider() {
          if (fait || api.fini()) return;
          fait = true; ok.disabled = true;
          const justes = contenu.map((e, k) => e === nids[k]);
          els.forEach((el, k) => el.classList.add(justes[k] ? 'ok' : 'ko'));
          if (justes.every(Boolean)) { api.bon(`Les trois nids sont bons. Œuf en trop : ${oeufs.find(e => !nids.includes(e)).html} cm³.`); api.plus(2200, tour); }
          else { api.faux(nids.filter((n, k) => !justes[k]).map(calcul).join(' ; ') + '.'); api.plus(6500, tour); }
        }
        maj();
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'dn-tete' }, h('img', { src: art.img.bebe, alt: '', class: 'dn-deco' }), h('div', { class: 'dn-cartel', html: `<strong>V = ${frac(4, 3)} × π × <span class="dn-var">r</span>³</strong><small>Touche un œuf puis un nid, ou glisse-le.</small>` })),
          h('div', { class: 'dn-oeufs' }, boutons), h('div', { class: 'dn-nids' }, els), h('div', { class: 'row dn-boutons' }, ok));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.dnnids = mount;
})(window.MJ);
