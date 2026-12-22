/* Mini-jeu « Le coffre du jarl » (3e · problèmes ouverts, partie II : mettre un problème en équation).
   On choisit d'abord l'équation qui traduit l'énoncé (avec son schéma), puis on règle le cadenas sur la solution.
   Jeu de réflexion : 8 coffres, une erreur permise à chaque fois. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { LIT, nb, sac } = MJ.Vik;
  const FERME = '<svg class="vk-ferme" viewBox="0 0 120 100" role="img" aria-label="Coffre fermé"><path d="M10 46 Q10 12 60 12 Q110 12 110 46 Z" fill="#8a4b22" stroke="#2b2018" stroke-width="4"/><rect x="8" y="44" width="104" height="48" rx="4" fill="#a8602c" stroke="#2b2018" stroke-width="4"/><path d="M26 16 V92 M94 16 V92" stroke="#f2b63c" stroke-width="8"/><path d="M8 46 H112" stroke="#f2b63c" stroke-width="7"/><rect x="47" y="40" width="26" height="28" rx="5" fill="#f2b63c" stroke="#2b2018" stroke-width="4"/><circle cx="60" cy="51" r="4.5" fill="#2b2018"/><path d="M60 52 v9" stroke="#2b2018" stroke-width="4"/></svg>';

  function mount(root, { art, scoreId, backHref }) {
    const suivant = sac(LIT);
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vk-stage vk-tresor', titre: 'Le coffre du jarl', bouton: '🗝️ Ouvrir les coffres !', unite: ['coffre ouvert', 'coffres ouverts'], titreFin: 'Tous les coffres sont ouverts !',
      consigne: 'Quelle équation traduit l’énoncé ?',
      regles: ['Le jarl, chef du village, ferme ses coffres avec des énigmes. Choisis d’abord l’<strong>équation</strong> qui traduit l’énoncé.', 'Résous-la ensuite, et règle le cadenas sur la valeur de x. Une seule erreur est permise par coffre.'],
      tour(api) {
        const p = suivant();
        let x = 0, erreurs = 0, fini = false;
        const bas = h('div', { class: 'vk-bas' }), coffre = h('div', { class: 'vk-coffre', html: FERME });
        const rate = msg => { if (!erreurs++) { api.essai(msg); return false; } fini = true; eqs.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.dataset.juste) b.classList.add('fo-bon'); }); api.faux(`${p.eq}. ${p.calc}.`); return true; };
        const eqs = h('div', { class: 'fo-choix vk-eqs' }, shuffle([p.eq, ...shuffle(p.fausses).slice(0, 2)]).map(e => {
          const bt = h('button', { class: 'fo-rep', type: 'button' }, e);
          if (e === p.eq) bt.dataset.juste = '1';
          bt.addEventListener('click', () => {
            if (fini || api.fini() || bt.disabled) return;
            if (e !== p.eq) { bt.disabled = true; bt.classList.add('fo-mauvais'); if (rate('Relis l’énoncé et regarde le schéma, morceau par morceau.')) api.continuer(); return; }
            bt.classList.add('fo-bon'); eqs.querySelectorAll('button').forEach(b => { b.disabled = true; if (b !== bt) b.remove(); }); sound('pop');
            api.info.innerHTML = 'C’est la bonne équation. <strong>Résous-la et règle le cadenas.</strong>'; cadenas();
          });
          return bt;
        }));
        function cadenas() {
          const ecran = h('output', { class: 'vk-ecran', 'aria-live': 'polite' }), maj = y => { if (fini) return; x = Math.max(0, Math.min(99, y)); ecran.textContent = `x = ${nb(x)}`; };
          const bt = q => h('button', { class: `vk-pas${q < 0 ? ' vk-moins' : ''}`, type: 'button', onclick: () => { sound('pop'); maj(x + q); } }, q > 0 ? `+ ${q}` : `− ${-q}`);
          const go = h('button', { class: 'btn', type: 'button', onclick: () => {
            if (fini || api.fini()) return;
            if (!x) { api.info.textContent = 'Règle d’abord le cadenas.'; return; }
            if (x === p.rep) { fini = true; coffre.innerHTML = `<img src="${art.img.coffre}" alt="Coffre ouvert, plein d’or">`; coffre.classList.add('vk-ouvert'); api.bon(`${p.calc}. ${p.fin}`); }
            else if (!rate('Le cadenas résiste : remplace x par ta valeur dans l’équation pour vérifier.')) return;
            go.remove(); ecran.textContent = `x = ${nb(p.rep)}`; api.continuer();
          } }, '🗝️ Tourner la clé');
          bas.append(h('div', { class: 'vk-reglage' }, ecran, h('div', { class: 'vk-pas-zone' }, [-10, -1, 1, 10].map(bt)), go)); maj(0);
          bas.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vk-duo-jeu' }, h('div', { class: 'vk-figzone', html: p.fig() }), h('div', { class: 'vk-parchemin' }, h('strong', {}, p.nom), h('p', {}, `${p.texte} ${p.data.filter(d => d.ok).map(d => d.t).join(' ')}`), h('p', {}, `x est ${p.inconnue}.`), h('p', { class: 'vk-question' }, p.question)), coffre), eqs, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vk-tresor'] = mount;
})(window.MJ);
