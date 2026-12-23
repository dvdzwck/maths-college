/* Mini-jeu « Le pont des mesures » (5e · symétries, partie III : les propriétés de conservation).
   Un triangle et son symétrique : glisse sur les trois planches du pont la mesure qui convient (longueur, angle, aire, périmètre).
   Série de 6 ponts, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle, glisser, sound } = MJ.U;
  const { TRI, NOMS, prime, perim, paire, cm, deg } = MJ.Sym;
  const { ang } = MJ.Angl;

  /* Trois demandes : une longueur, un angle (ou une deuxième longueur), puis l'aire ou le périmètre */
  function tirer(n = 0) {
    const T = pick(TRI), N = pick(NOMS), mode = n % 3 === 2 ? 'axe' : 'centre', aire = n % 2 === 0;
    const i = pick([0, 1, 2]), k = pick([0, 1, 2]), cote = [N[i], N[(i + 1) % 3]], c = T.cotes[i], a = T.angles[k], g = aire ? T.aire : perim(T);
    const D = [
      { q: `${prime((Math.random() < .5 ? cote : cote.reverse()).join(''))} = `, rep: `${c} cm` },
      { q: `${ang(prime(N[(k + 2) % 3] + N[k] + N[(k + 1) % 3]))} = `, rep: `${a}°` },
      { q: aire ? `Aire de ${prime(N)} = ` : `Périmètre de ${prime(N)} = `, rep: aire ? `${g} cm²` : `${g} cm` }
    ];
    const u = aire ? ' cm²' : ' cm', faux = [`${2 * c} cm`, `${2 * g}${u}`, `${180 - a}°`, a === 90 ? '45°' : `${2 * a}°`, ...T.cotes.map(x => `${x} cm`)];
    const E = new Set(D.map(d => d.rep));
    for (const f of faux.slice(0, 2).concat(shuffle(faux.slice(2)))) if (E.size < 7) E.add(f);
    return { T, N, mode, aire, g, D, etiquettes: shuffle([...E]) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'jk-stage', titre: 'Le pont des mesures', bouton: '🌉 Traverser le pont',
      consigne: 'Glisse la bonne mesure sur chaque planche.', unite: ['pont traversé', 'ponts traversés'],
      regles: ['Le triangle rouge est le <strong>symétrique</strong> du triangle bleu. Toutes les mesures du bleu sont connues.', 'Pose la bonne mesure sur chaque planche, <strong>sans mesurer</strong>. Glisse l’étiquette, ou touche-la : elle va sur la première planche vide.'],
      tour(api) {
        const E = tirer(n++), { T, N, mode } = E;
        let fait = false;
        const planches = E.D.map(d => h('button', { type: 'button', class: 'jk-planche' }, h('span', { html: d.q }), h('b', {}, '…')));
        const ok = h('button', { class: 'btn', type: 'button', disabled: true }, 'Valider');
        const poser = (p, t) => { if (fait) return; p._t = t; p.querySelector('b').textContent = t || '…'; p.classList.toggle('jk-pleine', !!t); if (t) sound('pop'); ok.disabled = !planches.every(x => x._t); };
        planches.forEach(p => p.addEventListener('click', () => poser(p, null)));
        const banque = h('div', { class: 'q-etiquettes' }, E.etiquettes.map(t => {
          const el = h('span', { class: 'etiquette', tabindex: 0, role: 'button' }, t);
          glisser(el, { cibles: () => planches, poser: p => poser(p, t), toucher: () => { const v = planches.find(p => !p._t); if (v) poser(v, t); } });
          return el;
        }));
        ok.addEventListener('click', () => {
          if (fait || api.fini()) return;
          fait = true; ok.disabled = true; banque.classList.add('off');
          let bons = 0;
          planches.forEach((p, i) => { const j = p._t === E.D[i].rep; bons += j; p.classList.add(j ? 'jk-juste' : 'jk-fausse'); if (!j) p.querySelector('b').innerHTML = `<s>${p._t}</s> ${E.D[i].rep}`; });
          const why = `Une symétrie conserve les longueurs, les angles, les périmètres et les aires.`;
          if (bons === 3) api.bon(why); else api.faux(why);
          api.plus(bons === 3 ? 2200 : 5000, () => this.tour(api));
        });
        api.info.textContent = 'Glisse la bonne mesure sur chaque planche.';
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'jk-ordre', html: `${prime(N)} est le symétrique de ${N} par rapport <strong>${mode === 'axe' ? 'à (d)' : 'à O'}</strong>. ${E.aire ? `Aire de ${N} : ${E.g} cm².` : `Périmètre de ${N} : ${E.g} cm.`}` }),
          h('div', { class: 'jk-duo' }, h('img', { class: 'jk-perso', src: art.img.kimono, alt: '' }), h('div', { class: 'jk-plan jk-plan-paire', html: paire(T, { noms: N, mode, cotes: cm(T.cotes), angles: deg(T.angles), classe: 'jk-paire' }) })),
          h('div', { class: 'jk-pont' }, planches), banque, h('div', { class: 'jk-centre' }, ok));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jk-mesures'] = mount;
  MJ.GAMES['jk-mesures'].tirer = tirer;   // pour les vérifications
})(window.MJ);
