/* Mini-jeu « Le duel des épées » (5e · angles, partie I : angles opposés par le sommet).
   Deux épées se croisent : un angle est connu, il faut poser la bonne mesure sur les trois autres (glisser ou toucher).
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle, glisser, sound } = MJ.U;

  function mount(root, { scoreId, backHref, art }) {
    const { dessin, ROUGE, BLEU, INK } = MJ.Angl;
    const P = [0, 0];
    /* Une épée : la pointe dans la direction a, la garde à l'opposé */
    const epee = a => `<g transform="rotate(${-a}) scale(.88)"><path d="M-104 -5 H128 L144 0 L128 5 H-104 Z" fill="#e9edf3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-100 0 H126" stroke="#a9b3c1" stroke-width="2"/><path d="M-104 -20 V20" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M-104 -20 V20" stroke="#f2b632" stroke-width="7" stroke-linecap="round"/><path d="M-112 0 H-142" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M-112 0 H-142" stroke="#8a5426" stroke-width="7" stroke-linecap="round"/></g>`;

    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'cf-stage', titre: 'Le duel des épées', bouton: '⚔️ En garde !', titreFin: 'Tournoi terminé !',
      consigne: 'Pose la bonne mesure sur chacun des trois angles, puis valide.', unite: ['duel gagné', 'duels gagnés'],
      regles: ['Deux épées se croisent et forment quatre angles. Tu connais un seul angle : trouve les trois autres !', 'Glisse les étiquettes sur les « ? », ou touche un « ? » puis une étiquette. Une même étiquette peut servir plusieurs fois.'],
      tour: function tour(api) {
        const a = pick([35, 40, 50, 55, 60, 70, 72, 75, 80, 100, 105, 110, 120, 125, 130, 140]), rot = pick([10, 15, 20, 25, -10]), k0 = pick([0, 1, 2, 3]);
        const vals = [a, 180 - a, a, 180 - a], bornes = [rot, rot + a, rot + 180, rot + 180 + a, rot + 360], donne = vals[k0];
        const F = dessin(19);
        F.brut(epee(rot) + epee(rot + a), -150, -128, 150, 128);
        F.secteur(P, bornes[k0], bornes[k0 + 1], { txt: `${donne}°`, r: 30, c: ROUGE });
        const fig = F.svg({ aria: `Deux épées croisées, un angle mesure ${donne} degrés` });
        const arene = h('div', { class: 'cf-arene', html: fig });
        let actif = null, fini = false;
        const slots = [0, 1, 2, 3].filter(k => k !== k0).map(k => {
          const m = (bornes[k] + bornes[k + 1]) / 2, p = F.pos(F.vers(P, m, vals[k] < 60 ? 84 : 66));
          const s = h('button', { class: 'cf-slot', type: 'button', style: `left:${p.x}%;top:${p.y}%`, 'aria-label': 'Angle à compléter' }, '?');
          s._bon = vals[k];
          s.addEventListener('click', () => { if (!fini) activer(s); });
          arene.append(s);
          return s;
        });
        const activer = s => { actif = s; slots.forEach(x => x.classList.toggle('actif', x === s)); };
        const poser = (s, x) => { if (fini) return; s.textContent = `${x}°`; s._val = x; sound('pop'); const vide = slots.find(y => y._val == null); activer(vide || null); btn.disabled = !!vide; };
        const pieges = [Math.abs(90 - donne), donne + 10, 170 - donne].filter(x => x > 0);
        const etiq = shuffle([...new Set([donne, 180 - donne, ...pieges.slice(0, 2)])]).map(x => {
          const e = h('span', { class: 'etiquette', tabindex: 0, role: 'button' }, `${x}°`);
          glisser(e, { cibles: () => slots, poser: s => poser(s, x), toucher: () => poser(actif || slots.find(s => s._val == null) || slots[0], x) });
          return e;
        });
        const btn = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => {
          if (fini || api.fini()) return;
          fini = true; btn.disabled = true;
          let ok = true;
          slots.forEach(s => { const j = s._val === s._bon; ok = ok && j; s.classList.remove('actif'); s.classList.add(j ? 'ok' : 'ko'); if (!j) s.textContent = `${s._bon}°`; });
          const why = `L’angle opposé par le sommet mesure aussi ${donne}° ; les deux autres : 180 − ${donne} = ${180 - donne}°.`;
          if (ok) { arene.classList.add('cf-choc'); api.bon(why); api.plus(1700, () => tour(api)); } else { api.faux(why); api.plus(3600, () => tour(api)); }
        } }, 'Valider');
        activer(slots[0]);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'cf-duel' }, h('img', { src: art.img.chevaliere, alt: '' }), arene, h('img', { src: art.img.bouclier, alt: '' })), h('div', { class: 'q-etiquettes cf-centre' }, etiq), h('div', { class: 'cf-centre' }, btn));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.epees = mount;
})(window.MJ);
