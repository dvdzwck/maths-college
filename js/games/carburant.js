/* Mini-jeu « Le ravitaillement » (3e · fonctions linéaires et pourcentages, partie I du cours).
   Chaque bonne réponse remplit le réservoir de la fusée ; quand il est plein, elle décolle (bonus).
   Questions : coefficient multiplicateur d'une hausse ou d'une baisse, évolution lue sur x ↦ kx,
   nouvelle quantité, quantité de départ. Une partie dure 60 s ; une erreur vide un peu le réservoir. */
(function (MJ) {
  const { h, pick, shuffle, sound, endScreen } = MJ.U;
  const { nb } = MJ.Aff;
  const DUREE = 60, PLEIN = 5;
  const TAUX = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75];

  /* Une question à trois réponses, avec les erreurs fréquentes comme pièges */
  function question(niveau) {
    const t = pick(TAUX), hausse = Math.random() < .5, k = hausse ? 1 + t / 100 : 1 - t / 100;
    const mot = hausse ? `augmenter de ${t} %` : `diminuer de ${t} %`;
    const evol = (h2, t2) => `${h2 ? 'Hausse' : 'Baisse'} de ${t2} %`;
    const types = niveau === 0 ? ['coef', 'evol'] : niveau === 1 ? ['coef', 'evol', 'apres'] : ['evol', 'apres', 'avant', 'coef'];
    const type = pick(types);
    const pieges = vals => [...new Set(vals.map(v => nb(v)))];
    if (type === 'coef') {
      const bonne = nb(k);
      const faux = pieges([t / 100, hausse ? 1 - t / 100 : 1 + t / 100, hausse ? 1 + t / 10 : t / 10, t]).filter(v => v !== bonne);
      return { texte: `Pour <strong>${mot}</strong>, on multiplie par…`, bonne, faux: shuffle(faux).slice(0, 2),
        why: `${hausse ? '1 + ' : '1 − '}${t} ÷ 100 = ${nb(k)} : c’est la fonction linéaire x ↦ ${nb(k)}x.` };
    }
    if (type === 'evol') {
      const bonne = evol(hausse, t);
      const faux = [evol(!hausse, t), evol(hausse, Math.round(k * 100)), hausse ? evol(hausse, t * 10) : evol(!hausse, Math.round(k * 100)), evol(hausse, t === 50 ? 5 : 50)];
      return { texte: `La fonction <strong>x ↦ ${nb(k)}x</strong> correspond à…`, bonne, faux: shuffle([...new Set(faux)].filter(v => v !== bonne)).slice(0, 2),
        why: `${nb(k)} ${hausse ? '>' : '<'} 1 : c’est une ${hausse ? 'hausse' : 'baisse'}, de ${hausse ? `${nb(k)} − 1` : `1 − ${nb(k)}`} = ${nb(t / 100)}, soit ${t} %.` };
    }
    const base = pick([20, 40, 60, 80, 120, 200, 300, 400]);
    const apres = base * k;
    if (type === 'apres') {
      const bonne = `${nb(apres)} L`;
      const faux = pieges([hausse ? base + t : base - t, hausse ? base * (1 - t / 100) : base * (1 + t / 100), base * t / 100]).map(v => `${v} L`).filter(v => v !== bonne);
      return { texte: `Le réservoir contient <strong>${base} L</strong>. Son contenu ${hausse ? 'augmente' : 'diminue'} de ${t} %. Combien de litres y a-t-il maintenant ?`, bonne, faux: shuffle(faux).slice(0, 2),
        why: `${base} × ${nb(k)} = ${nb(apres)} L.` };
    }
    const bonne = `${base} L`;
    const faux = pieges([hausse ? apres * (1 - t / 100) : apres * (1 + t / 100), hausse ? apres - t : apres + t, apres * k]).map(v => `${v} L`).filter(v => v !== bonne);
    return { texte: `Après une ${hausse ? 'hausse' : 'baisse'} de ${t} %, le réservoir contient <strong>${nb(apres)} L</strong>. Combien y avait-il au départ ?`, bonne, faux: shuffle(faux).slice(0, 2),
      why: `On cherche l’antécédent : ${nb(apres)} ÷ ${nb(k)} = ${base} L (vérification : ${base} × ${nb(k)} = ${nb(apres)}).` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let tick = 0, timer = 0;
    function start() {
      clearInterval(tick); clearTimeout(timer);
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, niveau = 0, fusees = 0, q = null, fini = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudF = h('span', { class: 'pill' }, '🚀 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Choisis la bonne réponse pour remplir le réservoir.');
      const jauge = h('div', { class: 'car-jauge' }, h('span'));
      const fusee = h('img', { src: art.img.fusee, alt: '', class: 'car-fusee' });
      const texte = h('p', { class: 'car-question' });
      const choix = h('div', { class: 'car-choix' });
      const stage = h('div', { class: 'stage e-stage car-board' },
        h('div', { class: 'car-pas' }, fusee, jauge), h('div', { class: 'car-droite' }, texte, choix));
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudF, hudS)), stage);
      const remplir = () => { jauge.firstChild.style.height = (niveau / PLEIN * 100) + '%'; };
      remplir();

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, 'Le ravitaillement'),
        h('p', {}, 'Augmenter de 20 %, c’est multiplier par 1,2 ; diminuer de 15 %, c’est multiplier par 0,85.'),
        h('p', {}, `Chaque bonne réponse remplit le réservoir. Au bout de ${PLEIN}, la fusée décolle et rapporte un bonus. Une erreur vide un peu le réservoir.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, '⛽ Faire le plein')));
      stage.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suivant();
      }

      function suivant() {
        if (fini) return;
        q = question(Math.min(2, Math.floor(justes / 4)));
        texte.innerHTML = q.texte;
        choix.innerHTML = '';
        shuffle([q.bonne, ...q.faux]).forEach(r => {
          const b = h('button', { class: 'btn ghost car-rep' }, r);
          b.addEventListener('click', () => repondre(r, b));
          choix.append(b);
        });
      }

      function repondre(r, b) {
        if (fini || !q) return;
        total++;
        const ok = r === q.bonne;
        [...choix.children].forEach(x => { x.disabled = true; if (x.textContent === q.bonne) x.classList.add('ok'); });
        if (ok) {
          serie++; justes++; niveau++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; sound('good');
          info.innerHTML = `<strong>Bien vu ! +${gain}</strong> ${q.why}`;
          if (niveau >= PLEIN) {
            fusees++; score += 30; hudF.textContent = `🚀 ${fusees}`;
            fusee.classList.remove('car-decolle'); void fusee.offsetWidth; fusee.classList.add('car-decolle');
            info.innerHTML = `<strong>Plein fait, décollage ! +${gain} et bonus +30</strong>`;
            niveau = 0;
          }
        } else {
          serie = 0; niveau = Math.max(0, niveau - 1); sound('bad'); b.classList.add('ko');
          info.innerHTML = `<strong>Fuite de carburant !</strong> ${q.why}`;
        }
        hudS.textContent = `Score : ${score}`; remplir();
        q = null;
        timer = setTimeout(suivant, ok ? 900 : 2200);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); clearTimeout(timer); q = null;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin du ravitaillement !',
          message: `<strong>${justes}</strong> bonne${justes > 1 ? 's' : ''} réponse${justes > 1 ? 's' : ''} sur ${total}, et ${fusees} fusée${fusees > 1 ? 's' : ''} lancée${fusees > 1 ? 's' : ''}.`,
          score, best, stars: fusees >= 2 ? 3 : fusees >= 1 ? 2 : justes > 0 ? 1 : 0, onReplay: start, backHref
        });
      }
    }
    start();
    return () => { clearInterval(tick); clearTimeout(timer); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.carburant = mount;
})(window.MJ);
