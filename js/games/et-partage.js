/* Mini-jeu « Le partage de l'étang » (6e · demi-droite graduée, partie III : choisir une graduation).
   Plusieurs animaux attendent, chacun avec son abscisse (1/2, 1/3, 5/6…). L'élève choisit en combien de parts égales partager l'unité
   pour que chacun tombe sur un nénuphar. Tout partage qui convient est accepté, même s'il n'est pas le plus petit.
   Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, shuffle, sound, frac } = MJ.U;
  const { q, systeme } = MJ.Grad;
  const MAX = 12, ANIMAUX = ['grenouille', 'tortue', 'crapaud', 'canard'];

  /* Nombres à placer : [numérateur, dénominateur] ou « 0,5 » ; k : le plus petit partage qui convient */
  const CAS = [
    { L: [[1, 2], [1, 3], [5, 6]], k: 6 }, { L: [[1, 2], [3, 4]], k: 4 }, { L: [[1, 2], [2, 3]], k: 6 }, { L: [[1, 2], [2, 5]], k: 10 },
    { L: [[1, 3], [5, 6]], k: 6 }, { L: [[1, 3], [3, 4]], k: 12 }, { L: [[3, 4], [3, 8]], k: 8 }, { L: [[1, 5], [7, 10]], k: 10 },
    { L: ['0,5', [1, 3]], k: 6 }, { L: ['0,25', [1, 2]], k: 4 }, { L: ['0,3', [1, 2]], k: 10 }, { L: [[1, 2], [2, 3], [3, 4]], k: 12 },
    { L: [[2, 3], [1, 6], [1, 2]], k: 6 }, { L: ['0,75', [1, 4]], k: 4 }, { L: ['0,5', [3, 5]], k: 10 }
  ];
  const nombre = x => (Array.isArray(x) ? { v: q(...x), html: frac(...x), d: x[1] } : { v: q(Number(x.replace(',', '.')) * 100, 100), html: x, d: q(Number(x.replace(',', '.')) * 100, 100).d });
  const convient = (c, k) => c.L.every(x => k % nombre(x).v.d === 0);

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'et-stage', titre: 'Le partage de l’étang', bouton: '🪷 Planter les nénuphars', unite: ['partage réussi', 'partages réussis'], titreFin: 'Chacun a trouvé son nénuphar !',
      regles: ['Chaque animal veut sauter à son abscisse, entre 0 et 1. <strong>En combien de parts égales partager l’unité</strong> pour que chacun tombe sur un nénuphar ?', 'Règle le partage avec − et +, puis valide. Plusieurs partages peuvent convenir !'],
      tour(api) {
        if (!sac.length) sac = shuffle(CAS);
        const c = sac.pop(), N = c.L.map(nombre);
        let k = 1, essais = 0, fini = false;
        const S = () => ({ ...systeme(q(0), q(1, k), k, k), nom: `L’unité partagée en ${k}` });
        const z = MJ.Mare.zone(art), dit = h('strong', { class: 'et-nb' });
        const regler = d => { if (fini) return; k = Math.max(1, Math.min(MAX, k + d)); sound('pop'); maj(); };
        const maj = () => { dit.textContent = k === 1 ? '1 part' : `${k} parts`; moins.disabled = k === 1; plus.disabled = k === MAX; z.montrer(S()); };
        const moins = h('button', { class: 'et-pas', type: 'button', 'aria-label': 'Une part de moins', onclick: () => regler(-1) }, '−'), plus = h('button', { class: 'et-pas', type: 'button', 'aria-label': 'Une part de plus', onclick: () => regler(1) }, '+');
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Tout le monde saute !');
        const bas = h('div', { class: 'et-bas' }, moins, dit, plus, go);
        const egaux = () => N.map((x, i) => (x.d === k && Array.isArray(c.L[i]) ? x.html : `${x.html} = ${frac(x.v.n * k / x.v.d, k)}`)).join(' &nbsp; ');
        const saute = () => z.montrer({ ...S(), points: N.map((x, i) => ({ i: x.v.n * k / x.v.d, img: ANIMAUX[i] })), vises: N.map(x => x.v.n * k / x.v.d) });
        function valider() {
          if (fini || api.fini()) return;
          const ok = convient(c, k);
          if (!ok && !essais++) {
            saute(); sound('boom');
            const x = N.find(y => k % y.v.d);
            return api.essai(`Plouf ! ${x.html} tombe entre deux nénuphars : on ne peut pas faire ${frac(1, x.v.d)} avec ${k} part${k > 1 ? 's' : ''}.`);
          }
          fini = true;
          if (!ok) k = c.k;
          saute(); bas.innerHTML = '';
          bas.append(h('p', { class: `et-lu ${ok ? 'et-juste' : 'et-rate'}`, html: egaux() }));
          const why = `Avec ${k} parts égales, chaque animal a son nénuphar.${ok && k > c.k ? ` Un partage en ${c.k} suffisait.` : ''}`;
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.info.textContent = 'Partage l’unité pour que chaque animal tombe sur un nénuphar.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'et-file' }, N.map((x, i) => h('div', { class: 'et-panneau et-animal' }, h('img', { src: art.img[ANIMAUX[i]], alt: '' }), h('strong', { class: 'et-gros', html: x.html })))), z.el, bas);
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['et-partage'] = mount;
  Object.assign(MJ.GAMES['et-partage'], { CAS, convient });   // pour les vérifications
})(window.MJ);
