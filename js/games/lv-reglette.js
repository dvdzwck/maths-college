/* Mini-jeu « La réglette à unités » (5e · chapitre 15, partie I) : on fait glisser les chiffres d'un nombre dans le tableau de conversion
   (3 colonnes par unité de volume, avec L, cL et mL en dessous). Étape 1 : placer le chiffre des unités (en orange) dans la colonne de l'unité.
   Étape 2 : lire le nombre dans la nouvelle unité. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  /* Colonne (0 à 11) du chiffre des unités pour chaque unité */
  const COL = { 'm³': 2, 'dm³': 5, 'cm³': 8, 'mm³': 11, L: 5, dL: 6, cL: 7, mL: 8 };
  const TETES = ['m³', 'dm³', 'cm³', 'mm³'];
  const LITRES = ['', '', '', '', '', 'L', 'dL', 'cL', 'mL', '', '', ''];
  const Q = [
    () => [pick(['3,5', '2,4', '1,7']), 'dm³', 'cm³'], () => [pick(['7500', '8200', '250', '640']), 'cm³', 'dm³'], () => [pick(['1,2', '0,4', '2,5']), 'm³', 'L'],
    () => [pick(['750', '125', '45']), 'mL', 'dm³'], () => [pick(['2,5', '0,8', '1,25']), 'L', 'cm³'], () => [pick(['33', '75', '20']), 'cL', 'cm³'],
    () => [pick(['12000', '4500', '800']), 'mm³', 'cm³'], () => [pick(['650', '90', '2300']), 'dm³', 'm³']
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'lv-stage', serie: 8, titre: 'La réglette à unités', bouton: '📏 Sortir la réglette', titreFin: 'Conversions réussies !', unite: ['conversion réussie', 'conversions réussies'],
      regles: ['Chaque unité de volume occupe <strong>3 colonnes</strong> du tableau.', 'Fais glisser les chiffres avec les flèches pour placer le <strong>chiffre des unités</strong> (en orange) dans la colonne de l’unité donnée, puis lis le nombre dans la nouvelle unité.'],
      tour(api) {
        if (!sac.length) sac = MJ.U.shuffle(Q);
        const [t, de, vers] = sac.pop()();
        const x = Number(t.replace(',', '.')), chiffres = t.replace(',', ''), rang = t.split(',')[0].length - 1;
        const { convertir, m, fmt, vol } = MJ.Vol, r = convertir(x, de, vers), bon = COL[de] - rang, max = 12 - chiffres.length;
        let pos, essais = 0, pose = false;
        do { pos = Math.floor(Math.random() * (max + 1)); } while (pos === bon);

        const ligne = h('tr', {}), table = h('table', { class: 'lv-conv lv-grand' },
          h('thead', {}, h('tr', {}, TETES.map(u => h('th', { colspan: 3, class: u === de ? 'lv-de' : u === vers ? 'lv-vers' : '' }, u)))),
          h('tbody', {}, ligne, h('tr', { class: 'lv-litres' }, LITRES.map((u, i) => h('td', { class: (i % 3 === 2 ? 'lv-fin' : '') + (u && u === de ? ' lv-de' : u && u === vers ? ' lv-vers' : '') }, u)))));
        function dessiner() {
          const [a, b] = [pos, pos + chiffres.length - 1], cible = COL[vers];
          ligne.replaceChildren(...Array.from({ length: 12 }, (_, i) => {
            const dedans = i >= a && i <= b, zero = pose && !dedans && ((i > b && i <= cible) || (i < a && i >= cible));
            return h('td', { class: [(i % 3 === 2 ? 'lv-fin' : ''), dedans ? 'lv-ch' : '', dedans && i - a === rang ? 'lv-unite' : '', zero ? 'lv-zero' : ''].join(' ') }, dedans ? chiffres[i - a] : zero ? '0' : '');
          }));
        }
        const bouger = d => { if (pose || api.fini()) return; const p = Math.max(0, Math.min(max, pos + d)); if (p !== pos) { pos = p; MJ.U.sound('flip'); dessiner(); } };
        const fl = (d, s, nom) => h('button', { class: 'lv-fleche', type: 'button', 'aria-label': nom, onclick: () => bouger(d) }, s);
        const bas = h('div', { class: 'lv-bas' }, fl(-1, '◀', 'Décaler vers la gauche'), h('button', { class: 'btn', onclick: valider }, 'C’est placé !'), fl(1, '▶', 'Décaler vers la droite'));

        function valider() {
          if (api.fini() || pose) return;
          if (pos === bon) return etape2('Bien placé ! Maintenant, lis le nombre dans la nouvelle unité.');
          if (!essais++) return api.essai(`Le chiffre des unités, ${chiffres[rang]}, doit être dans la colonne ${/L/.test(de) ? de : 'de droite des ' + de}.`);
          pos = bon; etape2('Voici le bon placement. À toi de lire le nombre dans la nouvelle unité.');
        }
        function etape2(msg) {
          pose = true; essais = 0; dessiner(); api.info.textContent = msg;
          const champ = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': `Nombre en ${vers}` }), trou = vol(r, vers);
          const form = h('form', { class: 'lv-form' }, h('label', { class: 'lv-champ' }, `${m(x, de)} = `, champ, ` ${vers}`), h('button', { class: 'btn', type: 'submit' }, 'Valider'));
          form.addEventListener('submit', e => {
            e.preventDefault();
            if (api.fini() || champ.readOnly) return;
            if (!champ.value.trim()) { api.info.textContent = 'Écris un nombre dans la case.'; return; }
            const v = trou.check(champ.value), egal = `${m(x, de)} = ${m(r, vers)}.`;
            const fin = () => { champ.readOnly = true; form.querySelector('button').remove(); api.continuer(); };
            if (v.ok) { api.bon(egal); champ.classList.add('lv-ok'); return fin(); }
            if (!essais++) return api.essai(v.msg || `Lis tous les chiffres jusqu’à la colonne des unités de ${vers}.`);
            champ.value = fmt(r); champ.classList.add('lv-corr'); api.faux(egal); fin();
          });
          bas.replaceWith(form); champ.focus({ preventScroll: true });
        }
        dessiner();
        api.stage.replaceChildren(
          h('div', { class: 'lv-ordre' }, h('img', { src: art.img.chimiste, alt: '' }), h('span', {}, 'Convertis ', h('strong', {}, m(x, de)), ' en ', h('strong', {}, vers), '.')),
          h('div', { class: 'lv-tab-wrap' }, table), bas);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lv-reglette'] = mount;
})(window.MJ);
