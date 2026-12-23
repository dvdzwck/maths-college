/* Mini-jeu « Les plaques effacées » (5e · chapitre 12, partie II) : un chiffre de la plaque est caché par la boue.
   On connaît un ou deux critères de divisibilité : il faut allumer TOUS les chiffres possibles. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const L = 'ABCDEFGHJKLMNPRSTVWXYZ'.split('');

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dt-stage', serie: 8, titre: 'Les plaques effacées', bouton: '🚗 Relever les plaques', titreFin: 'Toutes les plaques sont lues !', unite: ['plaque retrouvée', 'plaques retrouvées'],
      regles: ['La voiture de Rafle est couverte de boue : un chiffre de la plaque est illisible.',
        'Un témoin a remarqué une propriété du nombre. Allume <strong>tous les chiffres possibles</strong>, puis valide. Il peut y en avoir un seul… ou plusieurs !'],
      tour(api) {
        num++;
        const { c, pos, ds, sols, val } = MJ.Enq.plaque([1, 1, 2, 2, 2, 3, 3, 3][(num - 1) % 8]), choisis = new Set();
        const why = x => { const d = ds.find(k => val(x) % k !== 0); return MJ.Enq.critere(val(x), d || ds[ds.length - 1]); };
        let essais = 0;
        const trou = h('b', { class: 'dt-boue' }, '?');
        const lettres = () => pick(L) + pick(L);
        const plaque = h('div', { class: 'dt-plaque', role: 'img', 'aria-label': `Plaque ${c.map((x, i) => (i === pos ? 'chiffre effacé' : x)).join(' ')}` },
          h('i', {}, 'F'), h('span', {}, lettres()), h('span', { class: 'dt-tiret' }, '-'), ...c.map((x, i) => (i === pos ? trou : h('b', {}, String(x)))), h('span', { class: 'dt-tiret' }, '-'), h('span', {}, lettres()));
        const touches = h('div', { class: 'dt-chiffres' }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => {
          const b = h('button', { type: 'button', class: 'dt-chiffre', 'aria-pressed': 'false' }, String(x));
          b.addEventListener('click', () => { if (valider.disabled) return; const on = !choisis.has(x); on ? choisis.add(x) : choisis.delete(x); b.setAttribute('aria-pressed', on); b.classList.remove('dt-ko'); trou.textContent = choisis.size === 1 ? [...choisis][0] : '?'; });
          return b;
        }));
        const valider = h('button', { class: 'btn', onclick: verifier }, 'Valider');
        function verifier() {
          if (api.fini() || valider.disabled) return;
          if (!choisis.size) { api.info.textContent = 'Allume au moins un chiffre.'; return; }
          const trop = [...choisis].filter(x => !sols.includes(x)), manque = sols.filter(x => !choisis.has(x));
          const bilan = `${sols.length > 1 ? 'Les nombres possibles sont' : 'Le seul nombre possible est'} ${sols.map(val).join(' ; ')}.`;
          const fin = () => { valider.disabled = true; valider.remove(); [...touches.children].forEach((b, x) => { b.disabled = true; b.classList.toggle('dt-ok', sols.includes(x)); }); trou.textContent = sols.length === 1 ? sols[0] : '?'; api.continuer(); };
          if (!trop.length && !manque.length) { api.bon(`${bilan} ${why(sols[0])}`); return fin(); }
          essais++;
          trop.forEach(x => touches.children[x].classList.add('dt-ko'));
          const msg = trop.length ? `Avec ${trop[0]} : ${why(trop[0])}` : `Il manque ${manque.length} chiffre${manque.length > 1 ? 's' : ''}.`;
          if (essais === 1) api.essai(msg); else { api.faux(`${bilan} ${msg}`); fin(); }
        }
        api.stage.replaceChildren(
          h('div', { class: 'dt-ordre', html: `« Le nombre à 3 chiffres est <strong>divisible par ${ds.join(' et par ')}</strong>. »` }),
          h('div', { class: 'dt-ligne' }, h('img', { src: art.img[num % 2 ? 'voiture' : 'ratonCoffre'], alt: '', class: 'dt-petit' }), plaque),
          h('p', { class: 'dt-aide' }, 'Quels chiffres peuvent se cacher sous la boue ?'), touches, valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dt-plaques'] = mount;
})(window.MJ);
