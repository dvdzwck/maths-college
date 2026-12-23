/* Mini-jeu « Le message codé » (6e · points et droites, notations).
   Une phrase arrive au radiotélescope : on l'écrit avec les symboles des mathématiciens, en touchant les touches du pupitre.
   Toutes les écritures correctes sont acceptées ([AB] = [BA], (AB) = (BA)). Série de 8 messages sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;

  /* type : trait à nommer ('d', 'dd', 's'), appartenance ('in-…', 'out-…') ou longueur */
  function tirer(type) {
    const { lettres, ecrire, phrase } = MJ.Ciel, [a, b, m] = lettres(3), maj = t => t[0].toUpperCase() + t.slice(1);
    if (type === 'long') {
      const n = rand(3, 12);
      return { lettres: [a, b], plus: ['=', `${n} cm`], bon: `${a}${b} = ${n} cm`, txt: `La longueur du segment d’extrémités $${a}$ et $${b}$ est ${n} cm.`, indice: v => (/[[\](]/.test(v) ? 'Une longueur s’écrit sans crochets ni parenthèses.' : 'Écris la longueur, puis =, puis sa mesure.'), pourquoi: `Une longueur se note sans crochets : $${a}${b}$ = ${n} cm.` };
    }
    const [sens, t] = type.includes('-') ? type.split('-') : [null, type], nom = ecrire(t, a, b);
    const arret = t === 'd' ? 'Une droite continue des deux côtés : deux parenthèses.' : t === 's' ? 'Un segment s’arrête aux deux points : deux crochets.' : 'Une demi-droite s’arrête à son origine : crochet et origine en premier, parenthèse à la fin.';
    if (!sens) return { lettres: [a, b], plus: [], bon: nom, txt: `${maj(phrase(t, a, b))}.`, indice: () => arret, pourquoi: `${maj(phrase(t, a, b))} se note $${nom}$.` };
    const s = sens === 'in' ? '∈' : '∉', bon = `${m} ${s} ${nom}`;
    return { lettres: [a, b, m], plus: ['∈', '∉'], bon, txt: `Le point $${m}$ ${sens === 'in' ? 'appartient' : 'n’appartient pas'} ${phrase(t, a, b).replace(/^le /, 'au ').replace(/^la /, 'à la ')}.`,
      indice: v => { const c = MJ.Ciel.canon(v); return !/[∈∉]/.test(c) ? 'Il manque le symbole ∈ ou ∉.' : !c.startsWith(m + '∈') && !c.startsWith(m + '∉') ? 'Le point s’écrit en premier, avant ∈ ou ∉.' : !c.startsWith(m + s) ? '∈ veut dire « appartient », ∉ veut dire « n’appartient pas ».' : arret; }, pourquoi: `On écrit $${bon}$.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    const { N, T, canon } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'ob-stage', titre: 'Le message codé', bouton: '📡 Recevoir les messages', titreFin: 'Tous les messages sont codés !', unite: ['message codé', 'messages codés'],
      consigne: 'Écris la phrase avec les symboles mathématiques.',
      regles: ['Une phrase arrive au radiotélescope. Traduis-la avec les <strong>symboles</strong> du pupitre.', 'Crochet : on s’arrête au point. Parenthèse : on continue.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['d', 'dd', 'dd', 's', 'long', pick(['in-d', 'out-d']), pick(['in-s', 'out-s']), pick(['in-dd', 'out-dd'])]);
        const E = tirer(sac.pop());
        let saisie = [], essais = 0, fait = false;
        const ecran = h('div', { class: 'ob-ecran', 'aria-live': 'polite' });
        const lire = () => saisie.join('');
        const montrer = () => { ecran.innerHTML = saisie.length ? saisie.map(x => (/cm/.test(x) ? `<span class="ob-n">&nbsp;${x}</span>` : /[∈∉=]/.test(x) ? `<span class="ob-n">&nbsp;${x}&nbsp;</span>` : N(x))).join('') : '<span class="ob-vide">…</span>'; };
        const touche = (x, cl = '') => h('button', { class: 'ob-touche ' + cl, type: 'button', html: /^[A-Z]$/.test(x) ? N(x) : x, 'aria-label': { '[': 'crochet ouvrant', ']': 'crochet fermant', '(': 'parenthèse ouvrante', ')': 'parenthèse fermante', '∈': 'appartient à', '∉': 'n’appartient pas à' }[x] || x, onclick: () => { if (fait || saisie.length > 9) return; saisie.push(x); ecran.classList.remove('ob-ko'); montrer(); } });
        const effacer = h('button', { class: 'ob-touche ob-gomme', type: 'button', 'aria-label': 'Effacer', onclick: () => { if (!fait) { saisie.pop(); montrer(); } } }, '⌫');
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Envoyer');
        const pupitre = h('div', { class: 'ob-pupitre' }, h('div', {}, shuffle(E.lettres).map(x => touche(x, 'ob-lettre'))), h('div', {}, ['(', '[', ']', ')'].map(x => touche(x))), E.plus.length ? h('div', {}, E.plus.map(x => touche(x, x.length > 1 ? 'ob-large' : ''))) : null, h('div', {}, effacer, ok));
        /* « 6 cm = RT » vaut « RT = 6 cm » */
        const forme = t => canon(t).split('=').sort().join('=');
        function valider() {
          if (fait || api.fini()) return;
          if (!saisie.length) { api.info.textContent = 'Compose d’abord ton message avec les touches.'; return; }
          const juste = forme(lire()) === forme(E.bon);
          if (!juste && !essais++) { ecran.classList.add('ob-ko'); return api.essai(T(E.indice(lire()))); }
          fait = true;
          pupitre.remove();
          ecran.classList.remove('ob-ko'); ecran.classList.add(juste ? 'ob-ok' : 'ob-corrige');
          if (!juste) ecran.innerHTML = N(E.bon);
          juste ? api.bon(T(E.pourquoi)) : api.faux(T(E.pourquoi));
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'ob-radio' }, h('img', { src: art.img.antenne, alt: '' }), h('p', { class: 'ob-bulle-txt', html: T(E.txt) })), ecran, pupitre);
        montrer();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ob-message'] = mount;
  MJ.GAMES['ob-message'].tirer = tirer;   // pour les vérifications
})(window.MJ);
