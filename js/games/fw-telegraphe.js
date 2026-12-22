/* Mini-jeu « Le télégraphe » (3e · équations, partie V : mettre un problème en équation).
   Un message arrive au bureau du télégraphe. 1) Choisis l'équation qui le traduit. 2) Résous-la et envoie la réponse.
   Deux essais par message. Jeu de réflexion : 8 messages, sans limite de temps. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { sols, PB } = MJ.Eq;

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.West.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 messages sans chrono
      scoreId, backHref, classe: 'fw-telegraphe', titre: 'Le télégraphe', bouton: '📨 Recevoir les messages',
      consigne: 'Choisis l’équation qui traduit le message.', unite: ['message résolu', 'messages résolus'],
      regles: ['Chaque message raconte un problème et dit ce que représente x.',
        '<strong>1.</strong> Choisis l’équation qui traduit le message. <strong>2.</strong> Résous-la et tape la réponse.'],
      tour(api) {
        if (!sac.length) sac = shuffle(PB);
        const P = sac.pop()(), zone = h('div', { class: 'fw-zone' });
        let essais = 0;
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fw-ligne' }, h('img', { class: 'fw-perso fw-large', src: art.img.telegraphe, alt: '' }),
          h('div', { class: 'fw-message' }, h('small', {}, P.nom), h('p', {}, P.texte), h('p', {}, h('strong', {}, `On note x ${P.x}.`)))), zone);

        const resoudre = () => {
          zone.innerHTML = '';
          const champ = h('input', { class: 'q-trou fw-champ', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Valeur de x' });
          const envoyer = h('button', { class: 'btn', type: 'button' }, 'Envoyer');
          const juge = sols([P.sol], P.carre ? { [-P.sol]: 'Une longueur ne peut pas être négative.' } : {});
          let fait = false;
          const valider = () => {
            if (fait || api.fini()) return;
            if (!champ.value.trim()) { api.info.textContent = 'Tape la valeur de x avant d’envoyer.'; return; }
            const r = juge.check(champ.value.replace(/\s*(\$|kg|km|m|ans?|pi[èe]ces?)\s*$/i, ''));
            if (r.ok) { fait = true; champ.classList.add('ok'); fin(); api.bon(`${P.pourquoi} ${P.phrase}`); api.continuer(); return; }
            champ.classList.add('ko');
            if (++essais < 2) { api.essai(r.msg || 'Résous pas à pas, puis vérifie en remplaçant x dans l’équation.'); champ.select(); return; }
            fait = true; champ.value = juge.rep; champ.classList.remove('ko'); champ.classList.add('corrige'); fin(); api.faux(`${P.pourquoi} ${P.phrase}`); api.continuer();
          };
          const fin = () => { champ.readOnly = true; envoyer.remove(); };
          envoyer.addEventListener('click', valider);
          champ.addEventListener('input', () => champ.classList.remove('ko'));
          champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
          zone.append(h('div', { class: 'fw-panneau' }, h('small', {}, 'Résous'), h('strong', {}, P.eq)), h('div', { class: 'fw-reponse' }, h('span', {}, 'x ='), champ, P.unite ? h('span', {}, P.unite) : null, envoyer));
          champ.focus({ preventScroll: true });
        };

        const formes = [P.eq, ...P.fausses];
        zone.append(h('p', { class: 'fw-q' }, 'Quelle équation traduit ce message ?'), MJ.West.choix(formes.map(t => ({ html: t, bon: t === P.eq })), ok => {
          if (api.fini()) return;
          if (ok) { sound('good'); api.info.innerHTML = '<strong>Bonne traduction !</strong> Résous maintenant l’équation.'; api.plus(700, resoudre); return; }
          essais++; api.essai(`La bonne équation est ${P.eq}. Continue avec elle.`); api.plus(2200, resoudre);
        }, 'fw-equations'));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fw-telegraphe'] = mount;
})(window.MJ);
