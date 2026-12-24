/* Mini-jeu « Les énigmes du hibou » (4e · racine carrée, parties I et II : vrai ou faux).
   Le hibou apporte un parchemin : l'égalité est-elle vraie ? Les pièges sont ceux du cours
   (√16 = 8, √9 + √16 = √25, √−9 = −3, 6² = 12…). Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  /* [texte, vrai ?, explication] */
  const GENS = [
    () => { const { R } = MJ.Rac, r = rand(3, 12), v = Math.random() < .5, x = v ? r : pick([r + 1, r - 1, r * r / 2].filter(a => Number.isInteger(a) && a !== r)); return [`${R(r * r)} = ${x}`, v, `${R(r * r)} = ${r} car ${r}² = ${r * r}`]; },
    () => { const { R } = MJ.Rac, r = pick([4, 6, 8, 10, 12]); return [`${R(r * r)} = ${r * r / 2}`, false, `on ne divise pas par 2 : ${R(r * r)} = ${r} car ${r}² = ${r * r}`]; },
    () => { const r = rand(3, 12), v = Math.random() < .5; return [`${r}² = ${v ? r * r : 2 * r}`, v, `${r}² = ${r} × ${r} = ${r * r}`]; },
    () => { const n = rand(2, 10), v = Math.random() < .5; return [`(−${n})² = ${v ? '' : '−'}${n * n}`, v, `(−${n}) × (−${n}) = ${n * n}, un carré est toujours positif`]; },
    () => { const { R } = MJ.Rac, r = rand(2, 9); return [`${R(`−${r * r}`)} = −${r}`, false, `${R(`−${r * r}`)} n’existe pas : aucun nombre n’a un carré négatif`]; },
    () => { const { R } = MJ.Rac, n = pick([2, 3, 5, 7, 11, 13]), v = Math.random() < .6; return [`(${R(n)})<sup>2</sup> = ${v ? n : n * n}`, v, `le carré de ${R(n)} est ${n}, par définition`]; },
    () => { const { R } = MJ.Rac, n = rand(2, 9), v = Math.random() < .5; return [`${R(`(−${n})<sup>2</sup>`)} = ${v ? '' : '−'}${n}`, v, `(−${n})² = ${n * n} et ${R(n * n)} = ${n}`]; },
    () => { const { R, nonParfait, entre } = MJ.Rac, n = nonParfait(5, 120), { k, why } = entre(n), v = Math.random() < .5, a = v ? k : pick([k - 1, k + 1]); return [`${a} < ${R(n)} < ${a + 1}`, v, why]; },
    () => { const { R } = MJ.Rac, [a, b, c, s] = pick([[9, 16, 25, 7], [36, 64, 100, 14]]); return [`${R(a)} + ${R(b)} = ${R(c)}`, false, `${Math.sqrt(a)} + ${Math.sqrt(b)} = ${s}, mais ${R(c)} = ${Math.sqrt(c)}`]; },
    () => { const { R } = MJ.Rac, [n, a] = pick([[2, '1,41'], [3, '1,73'], [7, '2,65'], [5, '2,24']]), v = Math.random() < .5; return [`${R(n)} ${v ? '≈' : '='} ${a}`, v, `${a} est seulement une valeur approchée de ${R(n)}`]; },
    () => { const { R, nb } = MJ.Rac, r = rand(2, 9), v = Math.random() < .5; return [`${R(nb(r * r / 100))} = ${nb(v ? r / 10 : r / 100)}`, v, `${nb(r / 10)} × ${nb(r / 10)} = ${nb(r * r / 100)}`]; },
    () => { const { PARFAITS, nonParfait } = MJ.Rac, v = Math.random() < .5, n = v ? pick(PARFAITS.slice(3)) : pick([90, 48, 120, 72, 27, 50, nonParfait(10, 140)]), k = Math.floor(Math.sqrt(n)); return [`${n} est un carré parfait`, v, v ? `${n} = ${k}²` : `${k}² = ${k * k} et ${k + 1}² = ${(k + 1) ** 2}`]; },
    () => { const { R } = MJ.Rac, [x, v, w] = pick([[`${R(0)} = 0`, true, '0² = 0'], [`${R(1)} = 1`, true, '1² = 1'], [`${R('0,25')} > 0,25`, true, `${R('0,25')} = 0,5, plus grand que 0,25`]]); return [x, v, w]; }
  ];
  let avant = -1;
  const tirer = () => { let i; do i = rand(0, GENS.length - 1); while (i === avant); avant = i; const [t, vrai, why] = GENS[i](); return { t, vrai, why }; };

  function mount(root, { scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'rm-stage', titre: 'Les énigmes du hibou', bouton: '🦉 Écouter le hibou', titreTemps: 'Le hibou s’envole !', seuils: [10, 18], unite: ['énigme résolue', 'énigmes résolues'],
      consigne: 'Le parchemin dit-il vrai ?',
      regles: ['Le hibou farceur apporte des parchemins. Certains disent <strong>vrai</strong>, d’autres mentent.', 'Réponds vite, mais attention aux pièges : signes, moitié ou racine, exact ou approché…'],
      tour(api) {
        const E = tirer();
        const rep = v => { if (api.fini() || bts[0].disabled) return; bts.forEach((b, i) => { b.disabled = true; if (!i === E.vrai) b.classList.add('fo-bon'); else if (!i === v) b.classList.add('fo-mauvais'); }); const ok = v === E.vrai; ok ? api.bon(`${E.why}.`) : api.faux(`${E.why}.`); api.suivant(ok ? 1000 : 3000); };
        const bts = [h('button', { class: 'fo-rep', type: 'button', onclick: () => rep(true) }, 'Vrai'), h('button', { class: 'fo-rep', type: 'button', onclick: () => rep(false) }, 'Faux')];
        api.stage.replaceChildren(h('img', { class: 'rm-hibou', src: `${MJ.Rac.IMG}hibou.png`, alt: '' }), h('div', { class: 'rm-parchemin', html: E.t }), h('div', { class: 'fo-choix rm-vf' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rm-hibou'] = mount;
  Object.assign(MJ.GAMES['rm-hibou'], { tirer, GENS });   // pour les vérifications
})(window.MJ);
