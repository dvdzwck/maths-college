/* Mini-jeu « La machine à transformer » (3e · fonctions, partie I : notion de fonction).
   Un nombre entre dans la machine de l’inventeur, passe dans deux engrenages (« + 5 », « × 2 », « au carré »…)
   et ressort transformé : un programme de calcul est une fonction.
   Trois sortes d’épreuves : trouver le nombre qui sort (l’image), choisir la formule de la machine,
   écrire ce que fait la machine avec la notation f(4) = 13.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  /* Opérations des engrenages : { lab, f, ecr(texte de x) } */
  const OPS = {
    plus: b => ({ lab: `+ ${b}`, f: x => x + b, ecr: t => `${t} + ${b}`, prio: 1 }),
    moins: b => ({ lab: `− ${b}`, f: x => x - b, ecr: t => `${t} − ${b}`, prio: 1 }),
    fois: a => ({ lab: `× ${a}`, f: x => x * a, ecr: t => (t.includes(' ') ? `${a}(${t})` : `${a}${t}`), prio: 2 }),
    carre: () => ({ lab: 'au carré', f: x => x * x, ecr: t => (t.includes(' ') ? `(${t})²` : `${t}²`), prio: 3 })
  };
  const MODELES = [
    () => [OPS.fois(rand(2, 5)), OPS.plus(rand(1, 6))],
    () => [OPS.plus(rand(1, 5)), OPS.fois(rand(2, 4))],
    () => [OPS.fois(rand(2, 4)), OPS.moins(rand(1, 6))],
    () => [OPS.carre(), OPS.moins(rand(1, 5))],
    () => [OPS.carre(), OPS.plus(rand(1, 5))],
    () => [OPS.moins(rand(1, 4)), OPS.fois(rand(2, 3))]
  ];

  function mount(root, { art, scoreId, backHref }) {
    const { nb, par, v, X, fde } = MJ.Fn;
    let n = 0;
    return MJ.Atelier.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'in-transfo', titre: 'La machine à transformer', bouton: '⚙️ Mettre en marche',
      consigne: 'Un nombre entre dans la machine : que devient-il ?', unite: ['machine réglée', 'machines réglées'],
      regles: ['La machine applique ses engrenages <strong>dans l’ordre</strong>, de gauche à droite.',
        `À chaque nombre de départ, elle associe <strong>un seul</strong> résultat : c’est une <strong>fonction</strong>. Si elle transforme 4 en 13, on écrit ${fde('f', 4)} = 13.`],
      tour(api) {
        n++;
        const ops = pick(MODELES)(), x = pick([-3, -2, -1, 1, 2, 3, 4, 5]);
        const etapes = [x]; ops.forEach(o => etapes.push(o.f(etapes[etapes.length - 1])));
        const y = etapes[2];
        const type = n === 1 ? 'image' : pick(['image', 'image', 'formule', 'notation']);
        const panneau = h('div', { class: 'in-panneau-q' });
        /* La machine : entrée, deux engrenages, sortie */
        const jeton = t => h('div', { class: 'in-jeton' }, h('span', { html: t }));   // un seul bloc : f(x) reste sur une ligne
        const entree = h('div', { class: 'in-entree' }, h('small', {}, 'entrée'), jeton(type === 'formule' ? X : nb(x)));
        const sortie = h('div', { class: 'in-sortie' }, h('small', {}, 'sortie'), jeton(type === 'formule' ? fde() : type === 'notation' ? nb(y) : '?'));
        const engr = ops.map(o => h('div', { class: 'in-engrenage' },
          h('div', { class: 'in-roue', html: `<svg viewBox="-50 -50 100 100" aria-hidden="true"><path d="${roueDentee(40, 30, 10)}" fill="#f2b705" stroke="#23313f" stroke-width="4"/><circle r="12" fill="#23313f"/></svg>` }),
          h('strong', {}, o.lab), h('span', { class: 'in-inter' }, '')));
        const machine = h('div', { class: 'in-machine' }, entree, h('span', { class: 'in-tuyau' }), engr[0], h('span', { class: 'in-tuyau' }), engr[1], h('span', { class: 'in-tuyau' }), sortie);
        const montrerCalcul = () => {
          engr.forEach((e, i) => setTimeout(() => { e.classList.add('in-tourne'); e.querySelector('.in-inter').textContent = nb(etapes[i + 1]); }, 350 * i));
          setTimeout(() => { sortie.querySelector('.in-jeton').innerHTML = nb(y); sortie.classList.add('in-sort'); }, 700);
        };
        const calcul = `${nb(x)} → ${ops[0].lab} → ${nb(etapes[1])} → ${ops[1].lab} → ${nb(y)}.`;
        const fin = (bon, msg) => {
          if (api.fini()) return;
          if (type !== 'formule') montrerCalcul();
          if (bon) { api.bon(msg); api.plus(1800, () => this.tour(api)); } else { api.faux(msg); api.plus(3200, () => this.tour(api)); }
        };
        let zone;
        if (type === 'image') {
          panneau.append(h('small', {}, `On met ${nb(x)} dans la machine.`), h('strong', {}, 'Quel nombre ressort ?'));
          const faux = [ops[1].f(x), ops[0].f(ops[1].f(x)), etapes[1], y + pick([-1, 1, 2]), -y].filter(z => z !== y);
          zone = MJ.Atelier.choix([{ html: nb(y), bon: true }, ...shuffle([...new Set(faux)]).slice(0, 3).map(z => ({ html: nb(z), bon: false }))],
            bon => fin(bon, bon ? calcul : `${calcul} Les engrenages s’appliquent dans l’ordre !`));
        } else if (type === 'formule') {
          panneau.append(h('small', { html: `Le nombre de départ s’appelle ${X}.` }), h('strong', {}, 'Quelle est la formule de la machine ?'));
          const bonne = ops[1].ecr(ops[0].ecr('x'));
          /* Formules fausses : engrenages inversés, oubli des parenthèses… */
          const inverse = ops[0].ecr(ops[1].ecr('x'));
          const sansPar = ops[0].prio < ops[1].prio ? `${ops[1].lab.replace('× ', '')}x ${ops[0].lab}`.replace('au carréx', 'x²') : null;
          const signe = bonne.includes('+') ? bonne.replace('+', '−') : bonne.replace('−', '+');
          const autres = [inverse, sansPar, signe, bonne.replace(/\d+/, d => String(+d + 1))];
          const tester = s => { const L = MJ.Lit.lire(s.replace(/−/g, '-')); return L ? [-2, 1, 3].map(t => MJ.Lit.evaluer(L.arbre, { x: t })) : null; };
          const ref = tester(bonne);
          const faux = [...new Set(autres.filter(Boolean))].filter(s => { const t = tester(s); return !t || t.some((z, k) => Math.abs(z - ref[k]) > 1e-9); });
          const joli = s => s.replace(/-/g, '−').replace(/x/g, X);   // le tiret d’abord : il y en a un dans le HTML de X
          zone = MJ.Atelier.choix([{ html: `${fde()} = ${joli(bonne)}`, bon: true }, ...shuffle(faux).slice(0, 3).map(s => ({ html: `${fde()} = ${joli(s)}`, bon: false }))],
            bon => fin(bon, `D’abord ${ops[0].lab} : ${joli(ops[0].ecr('x'))}, puis ${ops[1].lab} : ${joli(bonne)}.`), 'in-formules');
        } else {
          panneau.append(h('small', { html: `La machine ${v('f')} transforme ${nb(x)} en ${nb(y)}.` }), h('strong', {}, 'Comment l’écrire ?'));
          zone = MJ.Atelier.choix([
            { html: `${fde('f', x)} = ${nb(y)}`, bon: true },
            { html: `${fde('f', y)} = ${nb(x)}`, bon: false },
            { html: `${v('f')} × ${par(x)} = ${nb(y)}`, bon: false },
            { html: `${fde('f', 'x')} = ${nb(y)}`, bon: false }
          ], bon => fin(bon, `Entre les parenthèses, le nombre de départ ; après le =, le résultat : ${fde('f', x)} = ${nb(y)}.`), 'in-formules');
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau, h('div', { class: 'in-atelier' }, machine, h('img', { class: 'in-inventeur', src: art.img.inventeur, alt: '' })), zone);
      }
    });
  }
  /* Contour d'une roue dentée (n dents) */
  function roueDentee(R, r, n) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, e = Math.PI / n;
      const p = (rr, aa) => `${(rr * Math.cos(aa)).toFixed(1)} ${(rr * Math.sin(aa)).toFixed(1)}`;
      d += `${i ? 'L' : 'M'}${p(r, a - e * .9)} L${p(R, a - e * .45)} L${p(R, a + e * .45)} L${p(r, a + e * .9)} `;
    }
    return d + 'Z';
  }
  MJ.Atelier.roueDentee = roueDentee;

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.transfo = mount;
})(window.MJ);
