/* Mini-jeu « Le mur de la démonstration » (3e · réciproque et contraposée, parties II et III). Jeu de réflexion : 6 murs.
   L'élève monte la démonstration rédigée du cours, brique par brique : les points, les quotients, la comparaison,
   la propriété, la conclusion. Des briques fêlées (raisonnements faux) sont mélangées aux bonnes.
   Deux essais par mur : au premier, les mauvaises briques tombent. */
(function (MJ) {
  const { h, shuffle, glisser, sound } = MJ.U;
  const RANGS = [['ordre', '1. Les points'], ['calcul', '2. Les calculs'], ['compare', '3. Je compare'], ['prop', '4. La propriété'], ['concl', '5. Je conclus']];

  function mount(root, { art, scoreId, backHref }) {
    const { noms, rap, seg, fmt } = MJ.Th;
    const { mesures, croix, figLeg, preuve, d1, d2 } = MJ.Rec;

    return MJ.Cht.jeu(root, {
      serie: 6,
      scoreId, backHref, titre: 'Le mur de la démonstration', bouton: '🧱 Monter le mur',
      consigne: 'Pose les bonnes briques, de la première étape à la conclusion.', unite: ['mur solide', 'murs solides'],
      regles: ['Une démonstration se construit comme un mur : chaque brique a sa place. Glisse les briques (ou touche une place, puis une brique).',
        'Attention, certaines briques sont <strong>fêlées</strong> : elles racontent n’importe quoi ! Tu as deux essais par mur.'],
      tour(api) {
        const n = noms(), m = mesures({ demi: false }), [x, y] = croix(m), S = r => seg(n, r);
        const r1 = rap(S('SM'), S('SB')), r2 = rap(S('SN'), S('SC'));
        const pts = m.type === 'pap' ? [`${n.M}, ${n.S}, ${n.B}`, `${n.N}, ${n.S}, ${n.C}`] : [`${n.S}, ${n.M}, ${n.B}`, `${n.S}, ${n.N}, ${n.C}`];
        const calc = (a, b) => `${S('SM')} × ${S('SC')} = ${fmt(a)} et ${S('SN')} × ${S('SB')} = ${fmt(b)}`;
        const B = {
          ordre: [`${pts[0]} et ${pts[1]} sont alignés dans le même ordre.`, 'On voit sur la figure que les droites ont l’air parallèles.'],
          calcul: [calc(x, y), `${S('SM')} × ${S('SB')} = ${fmt(m.SM * m.SB)} et ${S('SN')} × ${S('SC')} = ${fmt(m.SN * m.SC)}`],
          compare: [`Donc ${r1} = ${r2}`, `Donc ${r1} ≠ ${r2}`],
          prop: ['D’après la réciproque du théorème de Thalès,', 'D’après la contraposée du théorème de Thalès,'],
          concl: [`${d1(n)} et ${d2(n)} sont parallèles.`, `${d1(n)} et ${d2(n)} ne sont pas parallèles.`]
        };
        const inverse = !m.egal;   // contraposée : la deuxième brique est la bonne pour les trois dernières étapes
        const briques = shuffle(RANGS.flatMap(([k]) => B[k].map((html, i) => ({ html, bon: (i === 1) === (inverse && k !== 'ordre' && k !== 'calcul') ? k : null }))));
        let essai = 1, clos = false, vise = null;
        const pose = {};   // étape → { b, el }

        const places = RANGS.map(([k]) => {
          const p = h('button', { class: 'ct-vide', type: 'button', 'data-k': k, onclick: () => { if (clos || p.classList.contains('juste')) return; pose[k] ? retirer(k) : viser(p); } }, 'touche ou glisse une brique');
          return p;
        });
        const place = k => places.find(p => p.dataset.k === k);
        const viser = p => { vise = p; places.forEach(q => { q.style.outline = q === p ? '4px solid #1c6dd0' : ''; }); };
        const retirer = k => { if (!pose[k]) return; pose[k].el.classList.remove('prise'); delete pose[k]; const p = place(k); p.className = 'ct-vide'; p.textContent = 'touche ou glisse une brique'; };
        const mettre = (b, el, p) => {
          if (clos || !p || p.classList.contains('juste')) return;
          retirer(p.dataset.k);
          pose[p.dataset.k] = { b, el }; el.classList.add('prise');
          p.className = 'ct-vide plein'; p.innerHTML = `<span>${b.html}</span>`; sound('pop'); viser(null);
        };
        const tas = h('div', { class: 'ct-briques' }, briques.map(b => {
          const el = h('div', { class: 'ct-brique', role: 'button', tabindex: 0, html: `<span>${b.html}</span>` });
          glisser(el, { cibles: () => places, poser: p => mettre(b, el, p), toucher: () => mettre(b, el, vise || places.find(p => !pose[p.dataset.k])) });
          return el;
        }));
        const btn = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (clos || api.fini()) return;
          if (RANGS.some(([k]) => !pose[k])) { api.info.textContent = 'Il manque des briques : remplis les cinq places.'; return; }
          const faux = RANGS.map(([k]) => k).filter(k => pose[k].b.bon !== k);
          RANGS.forEach(([k]) => { if (!faux.includes(k)) place(k).classList.add('juste'); });
          if (!faux.length) { clos = true; api.bon(`Le mur tient ! ${preuve(n, m)}`); return suite(); }
          if (essai === 1) {
            essai = 2; sound('bad'); faux.forEach(k => place(k).classList.add('tombe'));
            api.info.innerHTML = `<strong>${faux.length === 1 ? 'Une brique tombe' : faux.length + ' briques tombent'} !</strong> Garde les vertes et remplace les autres.`;
            clos = true;
            setTimeout(() => { clos = false; faux.forEach(retirer); }, 1100);
            return;
          }
          clos = true;
          faux.forEach(k => { const p = place(k); p.className = 'ct-vide juste'; p.innerHTML = `<span>${briques.find(b => b.bon === k).html}</span>`; });
          api.faux(`Voici le mur corrigé. ${preuve(n, m)}`); suite();
        } }, 'Vérifier le mur');
        const actions = h('div', { class: 'ct-actions' }, h('img', { src: art.img.brouette, alt: '', width: 90 }), btn);
        /* La correction se lit tranquillement : c'est l'élève qui passe au mur suivant */
        const suite = () => { tas.remove(); btn.replaceWith(h('button', { class: 'btn', type: 'button', onclick: e => { e.currentTarget.disabled = true; api.plus(0, () => this.tour(api)); } }, 'Continuer')); };

        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'eg-cartel' }, h('strong', {}, `${d1(n)} et ${d2(n)} sont-elles parallèles ?`)),
          h('div', { class: 'ct-ligne' }, MJ.Cht.zoneFig(figLeg(n, m)),
            h('div', { class: 'ct-mur' }, RANGS.map(([k, nom]) => h('div', { class: 'ct-rang' }, h('b', {}, nom), place(k))))),
          tas, actions);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.rcmur = mount;
})(window.MJ);
