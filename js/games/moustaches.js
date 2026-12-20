/* Mini-jeu « La boîte à moustaches » (3e · statistiques, partie V : quartiles et diagramme en boîte).
   Deux sortes d'épreuves, en alternance :
   - construire : la série rangée est affichée ; touche sur l'axe le minimum, Q1, la médiane, Q3 puis le maximum,
     la boîte se dessine au fur et à mesure (chaque indicateur juste rapporte des points) ;
   - lire : une boîte est tracée ; réponds à une question (Q3, écart interquartile, étendue, pourcentage).
   Moustache, le chat de la fête, donne les consignes. Jeu de réflexion : 6 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const ETAPES = [
    { c: 'min', nom: 'le minimum' }, { c: 'q1', nom: 'le premier quartile Q₁' }, { c: 'me', nom: 'la médiane Me' },
    { c: 'q3', nom: 'le troisième quartile Q₃' }, { c: 'max', nom: 'le maximum' }
  ];

  function mount(root, { art, scoreId, backHref }) {
    const { fr, resume, boite, rangQ1, rangQ3, tirage } = MJ.Stat;
    let n = 0;
    /* Une série dont la médiane est entière, sur un axe de 0 à 25 */
    const nouvelleSerie = N => {
      let s;
      do { s = tirage(N, 1, 24).sort((a, b) => a - b); } while (!Number.isInteger(resume(s).me) || new Set(s).size < N - 3);
      return s;
    };
    const AXE = { de: 0, a: 25, pas: 1, grand: 5 };
    return MJ.Foire.jeu(root, {
      serie: 6,   // jeu de réflexion : 6 questions sans chrono
      scoreId, backHref, classe: 'fo-moustaches', titre: 'La boîte à moustaches', bouton: '🐱 Miaou, on y va !',
      consigne: 'Construis la boîte à moustaches, ou lis-la.', seuils: [6, 12], unite: ['indicateur juste', 'indicateurs justes'],
      regles: ['La boîte à moustaches résume une série avec 5 indicateurs : <strong>minimum, Q₁, médiane, Q₃, maximum</strong>.',
        'Rang de Q₁ : N ÷ 4, arrondi à l’entier égal ou juste au-dessus. Rang de Q₃ : 3N ÷ 4, pareil. La médiane partage la série en deux groupes de même effectif.'],
      tour(api) {
        n++;
        const N = pick([8, 9, 10, 11, 12]), s = nouvelleSerie(N), r = resume(s);
        const chat = h('div', { class: 'fo-chat' }, h('img', { src: art.img.chat, alt: 'Moustache le chat' }), h('p', { class: 'fo-bulle' }));
        const dire = t => { chat.lastChild.innerHTML = t; };
        const serieEl = h('div', { class: 'fo-serie' }, s.map((x, i) => h('span', { class: 'fo-val' }, h('small', {}, i + 1), String(x))));
        const axe = h('div', { class: 'fo-axe' });
        api.stage.innerHTML = '';

        if (n % 2 === 1) {
          /* ----- Construire ----- */
          let etape = 0, fini = false;
          const vu = {};
          const dessiner = () => {
            axe.innerHTML = boite(vu, { ...AXE, cliquable: true, noms: true });
            axe.querySelectorAll('.st-cible').forEach(c => c.addEventListener('click', () => choisir(+c.dataset.v)));
          };
          const expl = c => ({
            min: `La plus petite valeur : ${r.min}.`,
            q1: `${N} ÷ 4 = ${fr(N / 4)} → ${rangQ1(N)}<sup>e</sup> valeur : Q₁ = ${r.q1}.`,
            me: N % 2 ? `${N} valeurs : la ${(N + 1) / 2}<sup>e</sup> est la médiane, ${r.me}.` : `${N} valeurs : moyenne des ${N / 2}<sup>e</sup> et ${N / 2 + 1}<sup>e</sup> valeurs, ${r.me}.`,
            q3: `3 × ${N} ÷ 4 = ${fr(3 * N / 4)} → ${rangQ3(N)}<sup>e</sup> valeur : Q₃ = ${r.q3}.`,
            max: `La plus grande valeur : ${r.max}.`
          }[c]);
          const suivante = () => { if (etape < 5) dire(`Touche sur l’axe <strong>${ETAPES[etape].nom}</strong>.`); };
          const choisir = v => {
            if (fini || api.fini()) return;
            const { c } = ETAPES[etape];
            vu[c] = r[c];
            if (v === r[c]) api.bon(expl(c)); else api.faux(`Tu as touché ${v}. ${expl(c)}`);
            etape++; dessiner();
            if (etape === 5) { fini = true; dire('Miaou ! La boîte est complète. Environ la moitié des valeurs sont dans la boîte.'); api.plus(2200, () => this.tour(api)); }
            else suivante();
          };
          dessiner(); suivante();
          api.stage.append(h('p', { class: 'fo-titre-serie' }, `Série rangée (${N} valeurs ; le petit nombre est le rang) :`), serieEl, chat, axe);
        } else {
          /* ----- Lire ----- */
          axe.innerHTML = boite(r, { ...AXE, noms: true });
          const Q = pick([
            { q: 'Que vaut Q₃ ?', bon: r.q3, faux: [r.q1, r.me, r.max], why: `Q₃ est le bord droit de la boîte : ${r.q3}.` },
            { q: 'Que vaut Q₁ ?', bon: r.q1, faux: [r.min, r.me, r.q3], why: `Q₁ est le bord gauche de la boîte : ${r.q1}.` },
            { q: 'Quel est l’écart interquartile ?', bon: r.q3 - r.q1, faux: [r.max - r.min, r.q3 + r.q1, r.me - r.q1], why: `Q₃ − Q₁ = ${r.q3} − ${r.q1} = ${r.q3 - r.q1}.` },
            { q: 'Quelle est l’étendue ?', bon: r.max - r.min, faux: [r.q3 - r.q1, r.max, r.max + r.min], why: `max − min = ${r.max} − ${r.min} = ${r.max - r.min}.` },
            { q: `Au moins 75 % des valeurs sont inférieures ou égales à…`, bon: r.q3, faux: [r.q1, r.me, r.max], why: `C’est la définition de Q₃ = ${r.q3}.` },
            { q: `Au moins 50 % des valeurs sont inférieures ou égales à…`, bon: r.me, faux: [r.q1, r.q3, r.max], why: `C’est la médiane, ${r.me}.` }
          ]);
          dire(Q.q);
          const rep = [{ html: fr(Q.bon), bon: true }, ...shuffle(Q.faux.filter(x => x !== Q.bon)).map(x => ({ html: fr(x), bon: false }))];
          const zone = MJ.Foire.choix(rep, bon => {
            if (api.fini()) return;
            bon ? api.bon(Q.why) : api.faux(Q.why);
            api.plus(bon ? 1400 : 2800, () => this.tour(api));
          });
          api.stage.append(chat, axe, zone);
        }
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.moustaches = mount;
})(window.MJ);
