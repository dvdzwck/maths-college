/* Mini-jeu « La couveuse » (5e · probabilités, partie I : issues favorables, événement certain ou impossible).
   Douze œufs numérotés de 1 à 12, un événement : on réchauffe toutes les issues favorables, puis on allume la lampe.
   Les œufs favorables éclosent. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const N = 12, TOUS = Array.from({ length: N }, (_, i) => i + 1);
  const BEBES = ['trice', 'ptero', 'stego', 'diplo', 'ankylo'];
  const FIXES = {
    rien: () => pick(['un nombre supérieur à 12', 'le 0', 'un nombre à trois chiffres', 'un multiple de 20']),
    tous: () => pick(['un nombre inférieur à 20', 'un nombre pair ou impair', 'un nombre compris entre 1 et 12', 'un nombre supérieur à 0'])
  };

  function tirer(n) {
    const type = n < 2 ? 'normal' : pick(['normal', 'normal', 'normal', 'court', 'court', 'rien', 'tous']);
    if (type === 'rien') return { t: FIXES.rien(), L: [] };
    if (type === 'tous') return { t: FIXES.tous(), L: TOUS };
    if (type === 'court') return pick([{ t: 'un nombre à deux chiffres', L: [10, 11, 12] }, (k => ({ t: `le ${k}`, L: [k] }))(pick(TOUS)), (a => ({ t: `un nombre entre ${a} et ${a + 3} (compris)`, L: [a, a + 1, a + 2, a + 3] }))(pick([2, 3, 4, 5, 6, 7]))]);
    return pick(MJ.Oeufs.evenements(N));
  }

  function mount(root, { scoreId, backHref }) {
    const { oeuf, eclos } = MJ.Oeufs, { liste, egal } = MJ.Proba;
    let n = 0, dernier = '';
    const image = k => `<svg viewBox="0 0 84 104" aria-hidden="true">${oeuf(null, 42, 52, 98, { num: k })}</svg>`;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'ov-stage', titre: 'La couveuse', bouton: '🥚 Ouvrir la couveuse', titreTemps: 'La couveuse s’éteint !', seuils: [5, 9], unite: ['couvée réussie', 'couvées réussies'],
      consigne: 'Touche toutes les issues favorables, puis allume la lampe.',
      regles: ['On prend au hasard un œuf numéroté de 1 à 12. Un <strong>événement</strong> s’affiche : touche <strong>toutes</strong> les issues favorables, puis allume la lampe pour les faire éclore.', 'Aucun œuf ne convient ? L’événement est <strong>impossible</strong>. Ils conviennent tous ? Il est <strong>certain</strong>.'],
      tour(api) {
        let E; do E = tirer(n); while (E.t === dernier); dernier = E.t; n++;
        const choix = new Set(); let fait = false;
        const oeufs = TOUS.map(k => {
          const b = h('button', { class: 'ov-oeuf', type: 'button', 'aria-pressed': 'false', 'aria-label': `Œuf ${k}`, html: image(k) });
          b.addEventListener('click', () => { if (fait || api.fini()) return; choix.has(k) ? choix.delete(k) : choix.add(k); b.classList.toggle('ov-chaud', choix.has(k)); b.setAttribute('aria-pressed', choix.has(k)); sound('flip'); });
          return b;
        });
        const why = E.L.length === N ? 'Tous les œufs conviennent : l’événement est certain, P = 1.' : E.L.length ? `Issue${E.L.length > 1 ? 's' : ''} favorable${E.L.length > 1 ? 's' : ''} : ${E.L.length > 1 ? liste(E.L) : E.L[0]}. P = ${egal(E.L.length, N)}.` : 'Aucun œuf ne convient : l’événement est impossible, P = 0.';
        const juger = L => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = L.length === E.L.length && L.every(k => E.L.includes(k)), bebes = shuffle(BEBES);
          oeufs.forEach((b, i) => {
            const fav = E.L.includes(i + 1), pris = L.includes(i + 1);
            b.disabled = true; b.classList.remove('ov-chaud');
            if (fav) { b.innerHTML = eclos(bebes[i % 5], null, 'ov-saute') + `<i>${i + 1}</i>`; b.classList.add(pris || ok ? 'ov-ok' : 'ov-oubli'); } else if (pris) b.classList.add('ov-ko');
          });
          [rien, tous, lampe].forEach(b => { b.disabled = true; });
          if (!E.L.length) rien.classList.add('fo-bon'); if (E.L.length === N) tous.classList.add('fo-bon');
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1300 : 3000);
        };
        const lampe = h('button', { class: 'btn', type: 'button', onclick: () => { if (!choix.size) { api.info.textContent = 'Touche d’abord un œuf, ou choisis « Impossible ».'; return; } juger([...choix]); } }, '💡 Allumer la lampe');
        const rien = h('button', { class: 'ov-extreme', type: 'button', onclick: () => juger([]) }, 'Impossible'), tous = h('button', { class: 'ov-extreme', type: 'button', onclick: () => juger(TOUS) }, 'Certain');
        api.stage.replaceChildren(h('div', { class: 'ov-question' }, h('small', {}, 'Événement'), `« Obtenir ${E.t} »`), h('div', { class: 'ov-couveuse' }, oeufs), h('div', { class: 'ov-boutons' }, rien, lampe, tous));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ov-incubateur'] = mount;
  Object.assign(MJ.GAMES['ov-incubateur'], { tirer });   // pour les vérifications
})(window.MJ);
