/* Mini-jeu « La loupe à antécédents » (3e · fonctions, partie II : image et antécédent).
   L’inventeur a perdu les nombres de départ : on connaît la machine f et le nombre qui est sorti.
   Avec la loupe, on sélectionne TOUS les antécédents parmi les nombres de −5 à 5 (il peut y en avoir 0, 1 ou 2),
   puis la machine affiche l’image de chaque nombre pour vérifier.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const NOMBRES = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

  function mount(root, { art, scoreId, backHref }) {
    const { nb, v, X, fde, affine, carre, moinsCarre } = MJ.Fn;
    let n = 0;
    /* Une fonction et un nombre b dont les antécédents (entre −5 et 5) sont connus */
    function epreuve() {
      const sorte = n === 2 ? 'carre' : pick(['affine', 'carre', 'carre', 'moinsCarre', 'decale']);
      let F;
      if (sorte === 'affine') F = affine(pick([2, 3, -1, -2]), pick([-3, -1, 1, 2, 4]));
      else if (sorte === 'carre') F = carre(pick([-4, -3, -1, 0, 1, 2]));
      else if (sorte === 'moinsCarre') F = moinsCarre(pick([5, 8, 10]));
      else { const d = pick([1, -1, 2]); F = { f: x => (x - d) ** 2, txt: `(${X} ${d > 0 ? '−' : '+'} ${Math.abs(d)})²` }; }
      const images = NOMBRES.map(F.f);
      let b;
      const aucun = sorte !== 'affine' && Math.random() < .2;
      if (aucun) b = sorte === 'carre' ? F.c - rand(1, 3) : sorte === 'moinsCarre' ? F.c + rand(1, 3) : -rand(1, 4);
      else b = pick(images);
      const ant = NOMBRES.filter((x, i) => images[i] === b);
      return { F, b, ant };
    }

    return MJ.Atelier.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'in-loupe', titre: 'La loupe à antécédents', bouton: '🔍 Prendre la loupe',
      consigne: 'Sélectionne tous les antécédents, puis vérifie.', unite: ['enquête réussie', 'enquêtes réussies'],
      regles: [`Si ${v('f')}(${v('a')}) = ${v('b')}, alors ${v('a')} est <strong>un antécédent</strong> de ${v('b')} : c’est un nombre de <strong>départ</strong> qui donne ${v('b')}.`,
        'Un nombre peut avoir <strong>zéro, un ou plusieurs</strong> antécédents : sélectionne-les <strong>tous</strong> parmi les nombres de −5 à 5, ou choisis « Aucun antécédent ».'],
      tour(api) {
        n++;
        const { F, b, ant } = epreuve();
        const choisis = new Set();
        let aucun = false, fait = false;
        const panneau = h('div', { class: 'in-panneau-q' },
          h('small', {}, 'La machine'), h('strong', { html: `${fde()} = ${F.txt}` }),
          h('span', { html: `a fabriqué le nombre <b class="in-cible">${nb(b)}</b>. Quels nombres de départ, entre −5 et 5 ?` }));
        const tuiles = NOMBRES.map(x => {
          const t = h('button', { class: 'in-tuile', type: 'button', 'aria-pressed': 'false' }, h('span', {}, nb(x)), h('small', { class: 'in-img' }, ''));
          t.addEventListener('click', () => {
            if (fait) return;
            if (choisis.has(x)) choisis.delete(x); else choisis.add(x);
            aucun = false; btnAucun.setAttribute('aria-pressed', 'false');
            t.setAttribute('aria-pressed', String(choisis.has(x)));
            MJ.U.sound('pop');
          });
          t._x = x;
          return t;
        });
        const btnAucun = h('button', { class: 'in-rep in-aucun', type: 'button', 'aria-pressed': 'false' }, 'Aucun antécédent');
        btnAucun.addEventListener('click', () => {
          if (fait) return;
          aucun = !aucun; choisis.clear();
          tuiles.forEach(t => t.setAttribute('aria-pressed', 'false'));
          btnAucun.setAttribute('aria-pressed', String(aucun));
        });
        const btnOk = h('button', { class: 'btn', type: 'button' }, 'Vérifier avec la machine');
        btnOk.addEventListener('click', () => {
          if (fait) return;
          if (!aucun && !choisis.size) { api.info.textContent = 'Sélectionne au moins un nombre, ou « Aucun antécédent ».'; return; }
          fait = true; btnOk.disabled = true;
          /* La machine calcule l'image de chaque nombre */
          tuiles.forEach((t, i) => setTimeout(() => {
            const y = F.f(t._x), estAnt = ant.includes(t._x);
            t.querySelector('.in-img').textContent = '→ ' + nb(y);
            t.classList.add(estAnt ? 'in-ant' : 'in-pas');
            if (choisis.has(t._x) && !estAnt) t.classList.add('in-erreur');
            if (!choisis.has(t._x) && estAnt) t.classList.add('in-oubli');
          }, 60 * i));
          const juste = ant.length ? (!aucun && ant.length === choisis.size && ant.every(x => choisis.has(x))) : aucun;
          const msg = ant.length
            ? `${nb(b)} a ${ant.length} antécédent${ant.length > 1 ? 's' : ''} : ${ant.map(nb).join(' et ')}.`
            : `Aucun nombre ne donne ${nb(b)} : ${nb(b)} n’a pas d’antécédent.`;
          setTimeout(() => {
            if (juste) { api.bon(msg); api.plus(2000, () => this.tour(api)); }
            else { api.faux(msg + (ant.length > 1 && choisis.size && ant.some(x => choisis.has(x)) ? ' Il fallait les trouver tous !' : '')); api.plus(3600, () => this.tour(api)); }
          }, 60 * NOMBRES.length + 100);
        });
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'in-loupe-tete' }, h('img', { class: 'in-loupe-img', src: art.img.loupe, alt: '' }), panneau),
          h('div', { class: 'in-tuiles' }, tuiles),
          h('div', { class: 'in-choix' }, btnAucun, btnOk));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.loupe = mount;
})(window.MJ);
