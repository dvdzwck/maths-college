/* Mini-jeu « Le cristal sur mesure » (5e · chapitre 15, partie II) : on fait pousser un cristal en forme de pavé, fait de cubes de 1 cm³.
   On règle la longueur, la largeur et la hauteur pour obtenir le volume commandé, en respectant une contrainte (hauteur imposée, cube, base carrée…).
   Plusieurs cristaux sont parfois possibles : tous sont acceptés. Série de 8 commandes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const MAX = 6, NOMS = { L: 'Longueur', l: 'Largeur', h: 'Hauteur' };
  const distinctes = d => new Set([d.L, d.l, d.h]).size === 3;
  /* Commandes : V, texte de la contrainte, ok(d), conseil si le volume est bon mais pas la contrainte, exemple de solution */
  const COMMANDES = [
    () => { const [V, k, s] = pick([[24, 2, [4, 3, 2]], [30, 3, [5, 2, 3]], [40, 2, [5, 4, 2]], [36, 3, [4, 3, 3]], [60, 4, [5, 3, 4]], [48, 4, [4, 3, 4]]]); return { V, t: `une hauteur de ${k} cm`, ok: d => d.h === k, non: `La hauteur doit mesurer ${k} cm.`, s, aide: `Il faut une couche de ${V} ÷ ${k} = ${V / k} cubes.` }; },
    () => { const c = pick([2, 3, 4, 5]); return { V: c ** 3, t: 'un cube', ok: d => d.L === d.l && d.l === d.h, non: 'Un cube a trois dimensions égales.', s: [c, c, c], aide: 'L’arête est la même partout : cherche le nombre à écrire trois fois dans … × … × …' }; },
    () => { const [V, c, k] = pick([[18, 3, 2], [32, 4, 2], [48, 4, 3], [50, 5, 2], [45, 3, 5], [12, 2, 3]]); return { V, t: 'une base carrée (longueur = largeur)', ok: d => d.L === d.l, non: 'La longueur et la largeur doivent être égales.', s: [c, c, k], aide: `Essaie une base de ${c} cm sur ${c} cm.` }; },
    () => { const s = pick([[4, 3, 2], [5, 3, 2], [5, 4, 2], [5, 4, 3], [6, 5, 2], [6, 4, 3]]), V = s[0] * s[1] * s[2]; return { V, t: 'trois dimensions différentes, toutes plus grandes que 1 cm', ok: d => distinctes(d) && Math.min(d.L, d.l, d.h) > 1, non: 'Les trois dimensions doivent être différentes et plus grandes que 1 cm.', s, aide: `Essaie avec une hauteur de ${s[2]} cm.` }; },
    () => { const [a, b, k] = pick([[5, 4, 3], [6, 2, 5], [5, 5, 4], [6, 5, 3], [4, 2, 6]]), V = a * b * k; return { V, t: `une base de ${a} cm sur ${b} cm`, ok: d => (d.L === a && d.l === b) || (d.L === b && d.l === a), non: `La base doit mesurer ${a} cm sur ${b} cm.`, s: [a, b, k], aide: `Une couche contient ${a} × ${b} = ${a * b} cubes.` }; },
    () => { const [V, a, s] = pick([[20, 5, [5, 2, 2]], [36, 6, [6, 3, 2]], [40, 5, [5, 4, 2]], [54, 6, [6, 3, 3]], [16, 4, [4, 2, 2]]]); return { V, t: `une longueur de ${a} cm`, ok: d => d.L === a, non: `La longueur doit mesurer ${a} cm.`, s, aide: `Largeur × hauteur doit donner ${V} ÷ ${a} = ${V / a}.` }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'lv-stage', serie: 8, titre: 'Le cristal sur mesure', bouton: '💎 Faire pousser', titreFin: 'Quels beaux cristaux !', unite: ['cristal réussi', 'cristaux réussis'],
      regles: ['Au labo, les cristaux sont des pavés droits faits de petits cubes de <strong>1 cm³</strong>.', 'Règle la longueur, la largeur et la hauteur pour obtenir exactement le <strong>volume commandé</strong>. Il y a parfois plusieurs solutions !'],
      tour(api) {
        const { cubes, m } = MJ.Vol;
        if (!sac.length) sac = shuffle(COMMANDES);
        const q = sac.pop()(), d = { L: 1, l: 1, h: 1 };
        let essais = 0, fait = false;
        const vue = h('div', { class: 'lv-cristal' }), valeurs = {};
        const dessiner = () => { vue.innerHTML = cubes(d.L, d.l, d.h, { classe: 'lv-pousse', cadre: MAX }); Object.keys(d).forEach(k => { valeurs[k].textContent = `${d[k]} cm`; }); };
        const reglages = h('div', { class: 'lv-reglages' }, Object.keys(d).map(k => {
          valeurs[k] = h('b', {});
          const bt = (s, x, nom) => h('button', { type: 'button', class: 'lv-fleche', 'aria-label': `${NOMS[k]} : ${nom}`, onclick: () => { const v = d[k] + x; if (fait || v < 1 || v > MAX) return; d[k] = v; MJ.U.sound('flip'); dessiner(); } }, s);
          return h('div', { class: 'lv-reglage' }, h('span', {}, NOMS[k]), bt('−', -1, 'un de moins'), valeurs[k], bt('+', 1, 'un de plus'));
        }));
        const calc = () => `${d.L} × ${d.l} × ${d.h} = ${m(d.L * d.l * d.h, 'cm³')}`;
        const valider = h('button', { class: 'btn', onclick() {
          if (api.fini() || fait) return;
          const V = d.L * d.l * d.h, bonV = V === q.V, ok = bonV && q.ok(d), fin = () => { fait = true; valider.remove(); reglages.classList.add('lv-off'); api.continuer(); };
          if (ok) { api.bon(`${calc()} : ${d.L * d.l} cubes par couche et ${d.h} couche${d.h > 1 ? 's' : ''}.`); return fin(); }
          const msg = bonV ? `Le volume est bon, mais il y a une contrainte. ${q.non}` : `Ton cristal : ${calc()}. ${V > q.V ? 'C’est trop.' : 'Ce n’est pas assez.'}`;
          if (!essais++) return api.essai(`${msg} ${q.aide}`);
          [d.L, d.l, d.h] = q.s; dessiner(); api.faux(`Une solution : ${calc()}.`); fin();
        } }, 'Livrer le cristal');
        dessiner();
        api.stage.replaceChildren(
          h('div', { class: 'lv-ordre' }, h('img', { src: art.img.lunettes, alt: '' }), h('span', {}, 'Commande : ', h('strong', {}, m(q.V, 'cm³')), ' avec ', h('strong', {}, q.t), '.')),
          h('div', { class: 'lv-atelier' }, vue, reglages), valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lv-cristal'] = mount;
})(window.MJ);
