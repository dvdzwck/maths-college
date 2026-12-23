/* Mini-jeu « Le moulin à coefficient » (6e · proportionnalité, partie I).
   Le moulin multiplie toujours par le même nombre. L'élève lit les tickets déjà passés, règle le moulin sur le bon coefficient,
   puis trouve la valeur qui manque : en descendant on multiplie, en remontant on divise. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { nb, num } = MJ.Prop, { GRANDEURS, departs, tableau } = MJ.Epi, { saisie, fige, panneau } = MJ.EpiJeu;
    let sac = [];

    function question() {
      if (!sac.length) sac = shuffle(GRANDEURS.concat(shuffle(GRANDEURS).slice(0, 2)));
      const G = sac.pop(), k = pick(G[2]), xs = departs(k, 3), i = pick([0, 1, 2]), remonter = Math.random() < .4;
      const x = xs[i], connus = xs.filter(v => v !== x);
      const faux = shuffle([...new Set([k + 1, k - 1, k * 2, k / 2, connus[0] * k - connus[0], k + 2])].filter(v => v > 0 && v !== k && Math.round(v * 10) === v * 10)).slice(0, 3);
      return { G, k, xs, i, x, remonter, connus, reps: shuffle([k, ...faux]) };
    }

    /* Le moulin : on verse en haut, la manivelle tourne, le résultat sort en bas */
    const moulin = (haut, coef, bas, tourne) => `<svg class="ep-moulin" viewBox="0 0 260 270" role="img" aria-label="Le moulin : ${haut} entre, ${bas} sort, coefficient ${coef}">
      <path d="M70 60H190L160 108H100Z" fill="#f2b45c" stroke="#3a1730" stroke-width="5" stroke-linejoin="round"/>
      <rect x="86" y="106" width="88" height="84" rx="10" fill="#b8432f" stroke="#3a1730" stroke-width="5"/>
      <g class="${tourne ? 'ep-tourne' : ''}"><path d="M174 148H214" stroke="#3a1730" stroke-width="12"/><path d="M176 148H214V120" fill="none" stroke="#c9c3cf" stroke-width="6"/><circle cx="214" cy="116" r="11" fill="#ffcf5c" stroke="#3a1730" stroke-width="4"/></g>
      <path d="M100 190H160L182 244H78Z" fill="#1f7a78" stroke="#3a1730" stroke-width="5" stroke-linejoin="round"/>
      <rect x="92" y="126" width="76" height="44" rx="9" fill="#fff7e4" stroke="#3a1730" stroke-width="4"/>
      <text x="130" y="157" text-anchor="middle" class="ep-svgt" font-size="${coef.length > 5 ? 23 : 28}">${coef}</text>
      <rect x="88" y="8" width="84" height="44" rx="10" fill="#fff" stroke="#3a1730" stroke-width="4"/><text x="130" y="39" text-anchor="middle" class="ep-svgt" font-size="26">${haut}</text>
      <rect x="84" y="204" width="92" height="44" rx="10" fill="#fff" stroke="#3a1730" stroke-width="4"/><text x="130" y="235" text-anchor="middle" class="ep-svgt" font-size="26">${bas}</text></svg>`;

    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ep-stage', titre: 'Le moulin à coefficient', bouton: '⚙️ Tourner la manivelle', unite: ['réglage réussi', 'réglages réussis'], titreFin: 'Le moulin n’a plus de secret pour toi !',
      regles: ['Ce moulin multiplie toujours par le <strong>même nombre</strong> : le coefficient de proportionnalité. Regarde les deux colonnes connues et règle-le.',
        'Trouve ensuite le nombre qui manque : vers le bas on <strong>multiplie</strong>, vers le haut on <strong>divise</strong>. Tu as deux essais.'],
      tour(api) {
        const E = question(), y = v => v * E.k;
        let essais = 0, etape = 1;
        const cache = E.remonter ? [E.x, '?'] : ['?', y(E.x)];
        api.info.textContent = 'Règle d’abord le moulin : par combien multiplie-t-il ?';
        const ligneHaut = rempli => [E.G[0], ...E.xs.map(v => (v === E.x && E.remonter && !rempli ? '?' : v))];
        const ligneBas = rempli => [E.G[1], ...E.xs.map(v => (v === E.x && !E.remonter && !rempli ? '?' : y(v)))];
        const tab = h('div', { class: 'ep-zone', html: tableau(ligneHaut(), ligneBas()) });
        const machine = h('div', { class: 'ep-machine', html: moulin(nb(E.connus[0]), '× ?', nb(y(E.connus[0]))) });
        const bas = h('div', { class: 'ep-bas' });
        const T = E.remonter ? num(E.x, { [y(E.x) * E.k]: 'Pour remonter, on divise.' }) : num(y(E.x), { [E.x + E.k]: 'On multiplie, on n’ajoute pas.', [E.x / E.k]: 'Pour descendre, on multiplie.' });
        const why = `${nb(y(E.connus[0]))} ÷ ${E.connus[0]} = ${nb(E.k)} : le coefficient est ${nb(E.k)}. ${E.remonter ? `${nb(y(E.x))} ÷ ${nb(E.k)} = <strong>${E.x}</strong>` : `${E.x} × ${nb(E.k)} = <strong>${nb(y(E.x))}</strong>`}.`;

        const boutons = E.reps.map(r => h('button', { class: 'fo-rep', type: 'button', onclick: e => {
          if (etape !== 1 || api.fini()) return;
          if (r !== E.k) {
            const bt = e.currentTarget; bt.disabled = true; bt.classList.add('fo-mauvais');
            if (!essais++) return api.essai(`${E.connus[0]} × ${nb(r)} = ${nb(E.connus[0] * r)}, et pas ${nb(y(E.connus[0]))}. Divise le nombre du bas par celui du haut.`);
            return finir(false);
          }
          etape = 2; sound('good');
          machine.innerHTML = E.remonter ? moulin('?', `× ${nb(E.k)}`, nb(y(E.x)), true) : moulin(nb(E.x), `× ${nb(E.k)}`, '?', true);
          api.info.innerHTML = `<strong>Oui, × ${nb(E.k)} !</strong> Et maintenant, quel est le nombre qui manque ?`;
          api.stage.querySelector('.ep-panneau strong').textContent = 'Quel est le nombre qui manque ?';
          bas.innerHTML = '';
          bas.append(S.el, h('button', { class: 'btn', type: 'button', onclick: valider }, '✔ Valider'));
          S.input.focus({ preventScroll: true });
        } }, `× ${nb(r)}`));
        const S = saisie({ avant: `${E.remonter ? E.G[0] : E.G[1]} :`, label: 'Nombre manquant', valider: () => valider() });
        function valider() {
          if (etape !== 2 || api.fini()) return;
          if (!S.input.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
          const r = T.check(S.input.value);
          if (!r.ok && !essais++) { S.input.classList.add('ko'); return api.essai(r.msg || (E.remonter ? `On cherche le nombre qui, multiplié par ${nb(E.k)}, donne ${nb(y(E.x))}.` : `Calcule ${E.x} × ${nb(E.k)}.`)); }
          finir(r.ok);
        }
        function finir(ok) {
          etape = 3;
          tab.innerHTML = tableau(ligneHaut(true), ligneBas(true), { coef: nb(E.k), retour: E.remonter });
          machine.innerHTML = moulin(nb(E.x), `× ${nb(E.k)}`, nb(y(E.x)), true);
          bas.innerHTML = '';
          if (S.input.isConnected || S.input.value) { fige(S.input, T.rep, ok); }
          bas.append(h('p', { class: `ep-lu ${ok ? 'ep-juste' : 'ep-rate'}` }, `${E.x} × ${nb(E.k)} = ${nb(y(E.x))}`));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau(art.img.chameau, `${E.G[0]} et ${E.G[1].charAt(0).toLowerCase()}${E.G[1].slice(1)}`, 'Par combien le moulin multiplie-t-il ?'), h('div', { class: 'ep-duo' }, machine, tab), bas);
        bas.append(h('div', { class: 'fo-choix ep-quatre' }, boutons));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ep-moulin'] = mount;
})(window.MJ);
