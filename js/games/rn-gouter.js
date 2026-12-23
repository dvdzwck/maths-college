/* Mini-jeu « Le partage du ravitaillement » (6e · arrondi, partie III : valeur arrondie d'un quotient non décimal).
   L'élève déroule la division chiffre par chiffre, en regardant les restes. Il décide si elle s'arrête (=) ou non (≈),
   puis tape la valeur exacte, ou l'arrondi au centième. Série de 6 partages, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { ecr, num } = MJ.Dec;
  const { quotient, champQuotient, pourquoiQuotient } = MJ.Arr;

  /* [a, b, phrase, unité, image] */
  const SANS_FIN = [
    [10, 3, '3 marmottes se partagent 10 kg de fromage.', 'kg', 'fromage'], [20, 3, '3 randonneurs partagent une facture de 20 €.', '€', 'sac'], [5, 3, '3 gourdes se partagent 5 L d’eau.', 'L', 'gourde'],
    [2, 3, 'On coupe une corde de 2 m en 3 morceaux égaux.', 'm', 'chaussures'], [5, 6, '6 marmottes se partagent 5 kg de fromage.', 'kg', 'fromage'], [40, 9, '9 campeurs partagent une nuit à 40 €.', '€', 'tente'], [20, 6, 'On fait 20 km en 6 étapes égales.', 'km', 'chaussures'], [25, 6, '6 amis partagent 25 L d’eau.', 'L', 'gourde']
  ];
  const EXACTS = [
    [10, 4, '4 marmottes se partagent 10 kg de fromage.', 'kg', 'fromage'], [7, 2, '2 gourdes se partagent 7 L d’eau.', 'L', 'gourde'], [9, 4, 'On fait 9 km en 4 étapes égales.', 'km', 'chaussures'], [6, 5, '5 campeurs se partagent 6 kg de bois pour le feu.', 'kg', 'feu'], [5, 4, '4 randonneurs partagent une facture de 5 €.', '€', 'sac']
  ];
  /* Chiffres du quotient et restes : [chiffre, reste], le premier pour la partie entière */
  function etapes(a, b, max = 4) {
    const L = [[Math.floor(a / b), a % b]];
    while (L.length <= max && L[L.length - 1][1]) { const r = L[L.length - 1][1] * 10; L.push([Math.floor(r / b), r % b]); }
    return L;
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'rn-stage', titre: 'Le partage du ravitaillement', bouton: '🧀 Partager', unite: ['partage réussi', 'partages réussis'], titreFin: 'Tout le monde a sa part !',
      regles: ['Déroule la division, chiffre par chiffre. Si le <strong>reste est 0</strong>, elle s’arrête : la valeur est exacte (<strong>=</strong>). Si les <strong>restes reviennent toujours</strong>, elle ne s’arrête jamais (<strong>≈</strong>).',
        'Tape ensuite la part de chacun : la valeur exacte, ou l’<strong>arrondi au centième</strong>. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle([...shuffle(SANS_FIN).slice(0, 4), ...shuffle(EXACTS).slice(0, 2)]);
        const [a, b, phrase, u, im] = sac.pop(), S = etapes(a, b), q = quotient(a, b), T = q.fini ? num(q.m) : champQuotient(a, b, 10);
        const why = q.fini ? `${a} ÷ ${b} = <strong>${q.t}</strong> exactement.` : pourquoiQuotient(a, b, 10);
        let vu = 1, essais = 0, fini = false, etape = 1;
        api.info.textContent = 'Déroule la division pour voir les chiffres suivants.';
        const div = h('div', { class: 'rn-division' }), bas = h('div', { class: 'rn-bas' });
        const dessine = () => {
          const fin = vu === S.length, suite = fin && !q.fini;
          div.innerHTML = `<p class="rn-quotient">${a} ÷ ${b} = <b>${S.slice(0, vu).map(([c], i) => (i === 1 ? ',' : '') + c).join('')}${suite || !fin ? '…' : ''}</b></p>
            <div class="rn-restes"><span>restes :</span>${S.slice(0, vu).map(([, r]) => `<i class="${r ? '' : 'rn-zero'}">${r}</i>`).join('')}${suite ? '<span>…</span>' : ''}</div>`;
        };
        const suite = h('button', { class: 'btn', type: 'button', onclick: () => {
          vu++; sound('flip'); dessine();
          if (vu === S.length) { suite.remove(); choisir(); }
        } }, '➗ Chiffre suivant');
        function choisir() {
          api.info.textContent = 'Regarde les restes : la division s’arrête-t-elle ?';
          [['=', 'Elle s’arrête', true], ['≈', 'Elle ne s’arrête jamais', false]].forEach(([s, t, v]) => bas.append(h('button', { class: 'fo-rep rn-vers', type: 'button', onclick: e => {
            if (etape !== 1 || api.fini()) return;
            if (v !== q.fini) {
              const bt = e.currentTarget; bt.disabled = true; bt.classList.add('fo-mauvais');
              if (!essais++) return api.essai(q.fini ? 'Le dernier reste est 0 : il n’y a plus rien à partager.' : 'Le reste n’est jamais 0.');
              return finir(false);
            }
            etape = 2; sound('good'); saisir();
          } }, h('small', {}, t), s)));
        }
        const c = h('input', { class: 'rn-saisie', inputmode: 'decimal', autocomplete: 'off', size: 6, 'aria-label': 'Part de chacun' });
        c.addEventListener('input', () => c.classList.remove('ko'));
        c.addEventListener('keydown', e => { if (e.key === 'Enter' && !fini) { e.preventDefault(); valider(); } });
        function saisir() {
          api.info.innerHTML = q.fini ? '<strong>Oui, elle tombe juste.</strong> Tape la valeur exacte.' : '<strong>Oui, elle est sans fin.</strong> Tape l’arrondi au centième.';
          bas.innerHTML = '';
          bas.append(h('label', { class: 'rn-reponse' }, `${a} ÷ ${b} ${q.fini ? '=' : '≈'} `, c, ` ${u}`), h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider'));
          c.focus({ preventScroll: true });
        }
        function valider() {
          if (fini || api.fini()) return;
          if (!c.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
          const r = T.check(c.value);
          if (!r.ok && !essais++) { c.classList.add('ko'); return api.essai(r.msg || (q.fini ? 'Recopie tous les chiffres du quotient.' : 'Garde deux chiffres après la virgule : le troisième décide.')); }
          finir(r.ok);
        }
        function finir(ok) {
          fini = true; etape = 3; bas.innerHTML = '';
          bas.append(h('p', { class: `rn-lu ${ok ? 'rn-juste' : 'rn-rate'}` }, `${a} ÷ ${b} ${q.fini ? '=' : '≈'} ${T.rep} ${u}`));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'rn-ligne' }, h('img', { class: 'rn-perso', src: art.img[im], alt: '' }), h('div', { class: 'rn-panneau' }, h('small', {}, /morceaux/.test(phrase) ? 'Quelle est la longueur d’un morceau ?' : /étapes/.test(phrase) ? 'Quelle est la longueur d’une étape ?' : 'Quelle est la part de chacun ?'), h('strong', {}, phrase))), div, bas);
        bas.append(suite);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rn-gouter'] = mount;
  Object.assign(MJ.GAMES['rn-gouter'], { SANS_FIN, EXACTS, etapes });   // pour les vérifications
})(window.MJ);
