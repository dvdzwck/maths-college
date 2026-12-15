/* Mini-jeu « Les panneaux du chantier » (6e · notations [AB], (AB), [AB), partie IV du cours).
   Une voie est posée entre deux points : est-ce un segment, une demi-droite ou une droite ?
   Choisis le bon panneau, ou, dans l'autre sens, la voie qui correspond au panneau.
   Une partie dure 90 s ; chaque chantier attend au plus 15 s. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { voie, O } = MJ.Rails;
  const DUREE = 90, ATTENTE = 15, W = 340, H = 170;
  const LETTRES = 'ABCDEFGHKLMNRSTUV';

  /* Les quatre objets possibles, avec leur notation à partir des points P et Q */
  const TYPES = {
    seg: (p, q) => `[${p}${q}]`,
    dd: (p, q) => `[${p}${q})`,
    ddInv: (p, q) => `[${q}${p})`,
    dr: (p, q) => `(${p}${q})`
  };
  const NOMS = { seg: 'le segment', dd: 'la demi-droite', ddInv: 'la demi-droite', dr: 'la droite' };
  const POURQUOI = {
    seg: 'La voie s’arrête aux deux points : c’est un segment, noté avec deux crochets.',
    dd: 'La voie part du premier point (crochet) et continue sans fin après le second (parenthèse).',
    ddInv: 'La voie part du premier point (crochet) et continue sans fin après le second (parenthèse).',
    dr: 'La voie continue sans fin des deux côtés : c’est une droite, notée avec deux parenthèses.'
  };

  /* Dessin : deux points nommés et la voie (segment, demi-droite ou droite) */
  function dessin(type, p, q, w = W, hh = H) {
    const a = rand(-30, 30) * Math.PI / 180, L = w * .32;
    const cx = w / 2 + rand(-15, 15), cy = hh / 2 + rand(-8, 8);
    const A = [cx - Math.cos(a) * L / 2, cy - Math.sin(a) * L / 2], B = [cx + Math.cos(a) * L / 2, cy + Math.sin(a) * L / 2];
    const loin = w * 1.2, u = [Math.cos(a), Math.sin(a)];
    let d = A, f = B;
    if (type === 'dd' || type === 'dr') f = [B[0] + u[0] * loin, B[1] + u[1] * loin];
    if (type === 'ddInv' || type === 'dr') d = [A[0] - u[0] * loin, A[1] - u[1] * loin];
    const bout = P => `<rect x="-5" y="-14" width="10" height="28" rx="3" fill="#d6336c" stroke="${O}" stroke-width="2.5" transform="translate(${P[0]} ${P[1]}) rotate(${a * 180 / Math.PI})"/>`;
    const croix = (P, nom, dy) => `<path d="M${P[0] - 6} ${P[1] - 6} l12 12 M${P[0] + 6} ${P[1] - 6} l-12 12" stroke="#1d6fa3" stroke-width="3.5"/>
      <text x="${P[0]}" y="${P[1] + dy}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#1d6fa3" stroke="#fff" stroke-width="4" paint-order="stroke">${nom}</text>`;
    return `<svg viewBox="0 0 ${w} ${hh}" class="pan-svg"><rect width="${w}" height="${hh}" fill="#e9f5d9"/>
      ${voie(d[0], d[1], f[0], f[1], { ecart: 6, pas: 16 })}
      ${type === 'seg' || type === 'dd' ? bout([A[0] - u[0] * 8, A[1] - u[1] * 8]) : ''}${type === 'seg' || type === 'ddInv' ? bout([B[0] + u[0] * 8, B[1] + u[1] * 8]) : ''}
      ${croix(A, p, -16)}${croix(B, q, 32)}</svg>`;
  }

  function mount(root, { scoreId, backHref }) {
    let tick = 0;
    function start() {
      clearInterval(tick);
      let temps = DUREE, score = 0, justes = 0, total = 0, serie = 0, q = null, attente = ATTENTE, fini = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Choisis le panneau qui correspond à la voie posée.');
      const question = h('p', { class: 'pan-question' });
      const scene = h('div', { class: 'pan-scene' });
      const choix = h('div', { class: 'pan-choix' });
      const barre = h('div', { class: 'patience' }, h('span'));
      const stage = h('div', { class: 'stage pan-board' }, question, scene, choix, barre);
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)), stage);
      MJ.Rails.accueil(stage, 'Les panneaux du chantier', [
        'Les ouvriers posent des voies entre deux points. Une voie peut <strong>s’arrêter</strong> à un point (butoir rose) ou <strong>continuer sans fin</strong>.',
        'Segment [AB], demi-droite [AB) ou droite (AB) : choisis le bon panneau. Parfois, c’est le panneau qui est donné et tu dois trouver la bonne voie.',
        `Tu as ${DUREE} secondes. Les bonnes réponses à la suite rapportent des bonus.`
      ], '🚧 Au chantier !', jouer);

      function jouer() {
        tick = setInterval(() => {
          temps--; hudT.textContent = `⏱ ${temps} s`;
          attente--; maj();
          if (temps <= 0) return fin();
          if (attente <= 0 && q) { total++; serie = 0; sound('bad'); info.innerHTML = `<strong>Trop tard !</strong> ${q.why}`; suivant(); }
        }, 1000);
        suivant();
      }
      function maj() {
        barre.firstChild.style.width = Math.max(0, attente / ATTENTE * 100) + '%';
        barre.classList.toggle('urgent', attente <= 4);
      }

      function suivant() {
        if (fini) return;
        const [p, r] = shuffle(LETTRES.split('')).slice(0, 2);
        const type = pick(Object.keys(TYPES));
        const bonne = TYPES[type](p, r);
        q = { why: `C’était ${NOMS[type]} ${bonne}. ${POURQUOI[type]}` };
        choix.innerHTML = ''; scene.innerHTML = '';
        const inverse = total >= 3 && Math.random() < .4;
        const repondre = (ok, el) => valider(ok, el);
        if (!inverse) {
          question.innerHTML = 'Quel panneau faut-il planter à côté de cette voie ?';
          scene.innerHTML = dessin(type, p, r);
          // les quatre notations, plus parfois l'écriture équivalente du segment ou de la droite
          const opts = shuffle(Object.keys(TYPES).map(t => ({ t, txt: TYPES[t](p, r) })));
          opts.forEach(o => {
            const b = h('button', { class: 'pan-panneau' }, o.txt);
            b.addEventListener('click', () => repondre(o.t === type, b));
            choix.append(b);
          });
        } else {
          question.innerHTML = `Quelle voie correspond au panneau <span class="pan-panneau fixe">${bonne}</span> ?`;
          const types = shuffle([type, ...shuffle(Object.keys(TYPES).filter(t => t !== type)).slice(0, 2)]);
          scene.classList.add('trois');
          types.forEach(t => {
            const b = h('button', { class: 'pan-vignette', html: dessin(t, p, r, 240, 130), 'aria-label': `${NOMS[t]} ${TYPES[t](p, r)}` });
            b.addEventListener('click', () => repondre(t === type, b));
            scene.append(b);
          });
          return reset();
        }
        scene.classList.remove('trois');
        reset();
      }
      function reset() { attente = ATTENTE; maj(); }

      function valider(ok, el) {
        if (fini || !q) return;
        total++;
        if (ok) {
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Panneau planté ! +${gain}</strong>${serie >= 3 ? ` Série de ${serie} !` : ''}`;
        } else {
          serie = 0; sound('bad');
          info.innerHTML = `<strong>Mauvais panneau.</strong> ${q.why}`;
        }
        el.classList.add(ok ? 'ok' : 'ko');
        q = null;
        setTimeout(suivant, ok ? 500 : 1400);
      }

      function fin() {
        if (fini) return;
        fini = true; clearInterval(tick); q = null;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Fin du chantier !',
          message: `<strong>${justes}</strong> bonne${justes > 1 ? 's' : ''} réponse${justes > 1 ? 's' : ''} sur ${total}.`,
          score, best, stars: justes >= 16 ? 3 : justes >= 9 ? 2 : justes > 0 ? 1 : 0, onReplay: start, backHref
        });
      }
    }
    start();
    return () => clearInterval(tick);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.panneaux = mount;
})(window.MJ);
