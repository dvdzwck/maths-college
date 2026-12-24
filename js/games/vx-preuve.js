/* Mini-jeu « La vitre de la preuve » (4e · Triangles égaux, partie III).
   On démontre que deux longueurs ou deux angles sont égaux : on justifie trois informations, on choisit le cas d'égalité, on conclut.
   Chaque ligne juste allume un carreau de la vitre et ajoute son codage sur la figure. Série de 6 démonstrations sans chrono. */
(function (MJ) {
  const { h, shuffle, pick, glisser } = MJ.U;
  const SCENES = ['cerf', 'iso', 'croix', 'riviere', 'para1', 'para2', 'med', 'rect', 'biss'];

  /* lignes : [phrase avec {}, bonne étiquette, [[fausse, conseil]…]] */
  function tirer(id) {
    const X = MJ.Verre, { T } = MJ.Ciel, K = X.config(id), sens = K.faits.map(f => f.ty);
    /* étiquettes fausses : jamais une raison qui serait vraie elle aussi */
    const autres = f => shuffle(f.ty === 's' ? ['côté commun', 'angles opposés par le sommet', /commun/.test(f.why) && id !== 'rect' ? 'côtés opposés d’un parallélogramme' : null, K.faits.map(z => z.why).find(w => /milieu|isocèle|bissectrice/.test(w) && w !== f.why)] : ['côté commun', id === 'riviere' || /^para/.test(id) ? null : 'angles alternes-internes', /sommet/.test(f.why) ? 'angles droits' : 'angles opposés par le sommet']).filter(w => w && w !== f.why).slice(0, 2);
    const lignes = K.faits.map(f => [`${K.eq(f)} : {}.`, f.why, autres(f).map(w => [w, f.ty === 's' ? (/commun/.test(f.why) ? 'Ce côté appartient aux deux triangles.' : 'Relis l’énoncé : que sait-on de ces deux longueurs ?') : 'Regarde où se trouvent ces deux angles.'])]);
    lignes.push(['Cas d’égalité : {}.', X.CAS[K.cas], Object.keys(X.CAS).filter(c => c !== K.cas).map(c => [X.CAS[c], `On a trouvé ${sens.filter(x => x === 's').length} égalité${sens.filter(x => x === 's').length > 1 ? 's' : ''} de côtés et ${sens.filter(x => x === 'a').length || 'aucune'} d’angles.`])]);
    const bon = pick(K.homol), M = K.t2;
    lignes.push([T(`Les triangles $${K.t1}$ et $${M}$ sont égaux, donc {}.`), K.eq(bon), shuffle(K.faux).slice(0, 2).map(f => [K.eq(f), T(`Ils ne sont pas homologues : $${[0, 1, 2].map(i => `${K.t1[i]}$ ↔ $${M[i]}`).join('$, $')}$.`)])]);
    return { K, lignes, bon };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'vx-stage', titre: 'La vitre de la preuve', bouton: '💡 Allumer la première vitre', titreFin: 'Toutes les vitres brillent !', unite: ['preuve sans faute', 'preuves sans faute'],
      regles: ['Une figure ne prouve rien : il faut une <strong>démonstration</strong>.', 'Justifie trois informations, choisis le cas d’égalité, puis conclus. Glisse la bonne étiquette dans la case, ou touche-la : chaque ligne juste <strong>allume un carreau</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(SCENES);
        const E = tirer(sac.pop()), K = E.K, lignes = h('div', { class: 'vx-lignes' }), chips = h('div', { class: 'vx-chips' }), figure = h('div', { class: 'vx-zone' }), petit = innerWidth < 760;
        let i = 0, rates = 0, fait = false;
        const dessin = () => { figure.innerHTML = K.svg({ nb: Math.min(i, 3), montre: i < 3 ? [K.faits[i]] : i > 4 ? [E.bon] : [], fs: petit ? 24 : 20 }); };
        api.info.innerHTML = 'Pourquoi l’égalité en rouge est-elle vraie ?';
        const etape = () => {
          dessin();
          const [txt, bon, faux] = E.lignes[i], [av, ap] = txt.split('{}'), box = h('span', { class: 'vx-trou' }, '?'), carreau = h('p', { class: `vx-ligne vx-ligne-${i}` }, h('span', { html: av }), box, h('span', { html: ap }));
          lignes.append(carreau);
          const poser = (v, indice, el) => {
            if (fait || api.fini()) return;
            if (v !== bon) {
              el.classList.add('vx-raye'); box.classList.remove('vx-non'); void box.offsetWidth; box.classList.add('vx-non');
              if (!rates++) return api.essai(indice);
              MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${indice}`; return;
            }
            box.innerHTML = bon; box.className = 'vx-trou vx-rempli'; carreau.classList.add('vx-allume'); MJ.U.sound('pop');
            if (++i < E.lignes.length) { api.info.innerHTML = i < 3 ? '<strong>Oui !</strong> Et l’égalité suivante ?' : i === 3 ? '<strong>Oui !</strong> Trois informations : quel cas d’égalité ?' : '<strong>Oui !</strong> Conclus avec deux éléments homologues.'; return etape(); }
            fait = true; dessin(); chips.remove();
            const why = `Triangles égaux (${MJ.Verre.CAS[K.cas]}), donc ${K.eq(E.bon)}.`;
            rates > 2 ? api.faux(`Trop d’étiquettes fausses, mais la preuve est finie. ${why}`) : api.bon(why);
            api.continuer();
          };
          chips.replaceChildren(...shuffle([[bon, ''], ...faux]).map(([v, indice]) => { const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0, html: `<span>${v}</span>` }), go = () => { if (!el.classList.contains('vx-raye')) poser(v, indice, el); }; glisser(el, { cibles: () => [box], poser: go, toucher: go }); return el; }));
        };
        api.stage.replaceChildren(h('div', { class: 'vx-atelier' }, h('div', { class: 'vx-gauche' }, figure, h('p', { class: 'vx-enonce', html: K.enonce })), h('div', { class: 'vx-vitre' }, h('img', { class: 'vx-pensee', src: art.img.pensee, alt: '' }), lignes)), chips);
        etape();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vx-preuve'] = mount;
  Object.assign(MJ.GAMES['vx-preuve'], { tirer, SCENES });   // pour les vérifications
})(window.MJ);
