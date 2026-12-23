/* Mini-jeu « Le moule à chocolat » (4e · arithmétique, parties I et II : diviseurs et nombres premiers).
   On a n carrés de chocolat. On règle le nombre de rangées, le moule range les carrés ; sans carré perdu, la tablette est gardée.
   Quand toutes les tablettes sont trouvées, l'élève annonce si n est premier (une seule tablette possible) ou non.
   Jeu de réflexion : 6 lots sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const PREM = [7, 11, 13, 17, 19], COMP = [[8, 9, 10, 14, 15], [12, 16, 18, 20], [24, 28, 30, 36]];
  /* Une série : 2 nombres premiers et 4 nombres composés, de plus en plus riches */
  const lots = () => { const [a, b, c] = COMP.map(shuffle), p = shuffle(PREM); return [a[0], p[0], b[0], ...shuffle([p[1], b[1]]), c[0]]; };

  function mount(root, { scoreId, backHref }) {
    let L = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'bb-stage', titre: 'Le moule à chocolat', bouton: '🍫 Mouler', titreFin: 'Tout le chocolat est moulé !', unite: ['lot réussi', 'lots réussis'],
      consigne: 'Trouve toutes les tablettes, puis dis si le nombre est premier.',
      regles: ['Règle le nombre de rangées, puis moule une tablette <strong>rectangulaire</strong> qui utilise <strong>tous</strong> les carrés. Trouve toutes les tablettes possibles (2 × 6 et 6 × 2, c’est la même).', 'Quand il n’y en a plus, conclus : une seule tablette possible, c’est un <strong>nombre premier</strong>.'],
      tour(api) {
        const { diviseurs, estPremier } = MJ.Arith, { tablette } = MJ.Bonb;
        if (!L.length) L = lots();
        const n = L.shift(), but = diviseurs(n).filter(k => k * k <= n), trouves = new Set();
        let k = 1, rates = 0, fait = false;
        const dessin = h('div', { class: 'bb-moule' }), nb = h('b', {}), liste = h('div', { class: 'bb-trouves', 'aria-live': 'polite' });
        const montre = () => { nb.textContent = `${k} rangée${k > 1 ? 's' : ''}`; dessin.innerHTML = tablette(k, Math.floor(n / k), n % k, { t: n > 20 ? 24 : 36 }); moins.disabled = fait || k <= 1; plus.disabled = fait || k >= Math.min(n, 10); };
        const regle = d => { if (fait) return; k += d; sound('flip'); montre(); };
        const moins = h('button', { class: 'btn ghost', type: 'button', 'aria-label': 'Une rangée de moins', onclick: () => regle(-1) }, '−'), plus = h('button', { class: 'btn ghost', type: 'button', 'aria-label': 'Une rangée de plus', onclick: () => regle(1) }, '+');
        const ajoute = (a, auto) => { trouves.add(a); liste.append(h('span', { class: 'bb-trouve' + (auto ? ' bb-oubli' : '') }, `${a} × ${n / a}`)); };
        const mouler = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          if (n % k) { sound('bad'); api.info.innerHTML = `${n} = ${k} × ${Math.floor(n / k)} + ${n % k} : il reste des carrés, ${k} n’est pas un diviseur de ${n}.`; return; }
          const a = Math.min(k, n / k);
          if (trouves.has(a)) { api.info.innerHTML = `Tu as déjà la tablette ${a} × ${n / a}${a !== k ? ' : c’est la même, tournée' : ''}.`; return; }
          ajoute(a); sound('pop'); api.info.innerHTML = `${n} = ${a} × ${n / a} : ${a === n / a ? `${a} est un diviseur` : `${a} et ${n / a} sont des diviseurs`} de ${n}.`;
        } }, 'Mouler');
        const why = `Les diviseurs de ${n} : ${diviseurs(n).join(' ; ')}. ${estPremier(n) ? `Il y en a exactement deux : ${n} est premier.` : `Il y en a plus de deux : ${n} n’est pas premier.`}`;
        const conclure = premier => {
          if (fait || api.fini()) return;
          const oublis = but.filter(a => !trouves.has(a)), ok = !oublis.length && premier === estPremier(n);
          if (!ok && !rates++) return api.essai(oublis.length ? `Il manque ${oublis.length > 1 ? `${oublis.length} tablettes` : 'une tablette'}. ${premier && trouves.size > 1 ? 'Et un nombre premier n’a qu’une seule tablette.' : 'Essaie chaque nombre de rangées.'}` : `Tu as trouvé ${but.length} tablette${but.length > 1 ? 's' : ''}. Un nombre premier n’en a qu’une : 1 × lui-même.`);
          fait = true; oublis.forEach(a => ajoute(a, true)); montre();
          [mouler, ...fin].forEach(b => { b.disabled = true; }); fin[estPremier(n) ? 0 : 1].classList.add('fo-bon');
          ok ? api.bon(why) : api.faux(why); api.continuer();
        };
        const fin = [[true, `${n} est premier`], [false, `${n} n’est pas premier`]].map(([v, t]) => h('button', { class: 'fo-rep', type: 'button', onclick: () => conclure(v) }, t));
        api.stage.replaceChildren(h('div', { class: 'bb-question', html: `<b>${n}</b> carrés de chocolat` }), dessin, h('div', { class: 'bb-reglage' }, moins, nb, plus, mouler), liste,
          h('div', { class: 'bb-fin' }, h('span', {}, 'J’ai toutes les tablettes :'), h('div', { class: 'fo-choix' }, fin)), MJ.Bonb.echo(api));
        montre();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bb-moule'] = mount;
  Object.assign(MJ.GAMES['bb-moule'], { lots });   // pour les vérifications
})(window.MJ);
