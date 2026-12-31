/* Outils communs aux mini-jeux de l’Atelier des robots (3e · Scratch, déplacements et boucles) :
   - MJ.Robot.jeu : une partie chronométrée de 60 s avec 3 vies (jeux de réflexes)
     ou, avec « serie: 8 », une série de 8 questions sans limite de temps ni vies (jeux de réflexion) ;
     un score avec bonus de série, un écran d’accueil et l’écran de fin.
     MJ.Robot.jeu(root, { scoreId, backHref, titre, regles: [texte…], bouton, classe, consigne, seuils: [2 étoiles, 3 étoiles], serie,
                          unite: ['partie', 'parties'], tour: api => … })
     api : { stage, info, fini(), bon(msg), faux(msg), plus(ms, fn) } ; tour(api) pose une nouvelle épreuve.
   - MJ.Robot.choix(reponses, onRep, classe) : une rangée de boutons-réponses ({ html, bon }) ; la bonne s’allume en vert.
   - MJ.Robot.animer(svg, etats, { vitesse, fin }) : anime le robot-lutin d’une scène (MJ.Scr.scene) le long des états
     renvoyés par MJ.Scr.executer, en traçant les traits du stylo. Renvoie une fonction qui arrête l’animation. */
(function (MJ) {
  const { h, sound, endScreen, shuffle } = MJ.U;
  const DUREE = 60, VIES = 3;

  function jeu(root, o) {
    MJ.U.parQuestion(o);
    let tick = 0, alive = true, minuteurs = [];
    const stop = () => { clearInterval(tick); minuteurs.forEach(clearTimeout); minuteurs = []; MJ.Robot._stopAnims(); };

    function start() {
      stop();
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false;
      const P = o.serie ? MJ.U.serie(o.serie) : null, termine = () => P && P.derniere();
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '🔋'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, o.consigne || '');
      const stage = h('div', { class: 'stage ro-stage ' + (o.classe || '') });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, ...(P ? [P.hudQ, P.hudT] : [hudT, hudV]), hudS)), stage);

      const api = {
        stage, info,
        fini: () => fini || !alive,
        bon(msg) {
          if (fini) return;
          serie++; justes++;
          const gain = 10 + Math.min(serie - 1, 5) * 2;
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bravo ! +${gain}</strong> ${msg || ''}`;
        },
        faux(msg) {
          if (fini) return;
          serie = 0; fautes++; sound('bad');
          vies--; hudV.textContent = vies > 0 ? '🔋'.repeat(vies) : '🪫';
          info.innerHTML = `<strong>Raté !</strong> ${msg || ''}`;
          if (!P && vies <= 0) api.plus(900, fin);
        },
        plus(ms, fn) {
          if (termine()) fn = fin;
          else if (P && fn !== fin) { const f = fn; fn = () => { P.suivante(); f(); }; }
          minuteurs.push(setTimeout(() => { if (alive && (!fini || fn === fin)) fn(); }, ms));
        }
      };

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, o.titre),
        ...(o.regles || []).map(r => h('p', { html: r })),
        h('p', {}, P ? P.regle : `Tu as ${VIES} batteries et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, o.bouton || '🤖 Démarrer le robot')));
      stage.append(intro);

      function jouer() {
        if (P) { P.demarrer(); P.suivante(); }
        else tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        o.tour(api);
      }

      function fin() {
        if (fini) return;
        fini = true; stop(); if (P) P.stop();
        const best = MJ.Store.record(o.scoreId, score);
        const [s2, s3] = o.seuils || [4, 8], [u1, u2] = o.unite || ['réponse juste', 'réponses justes'];
        endScreen({
          title: P ? (o.titreFin || 'Mission terminée !') : vies <= 0 ? 'Batteries vides !' : 'Fin du chrono !',
          message: `<strong>${justes}</strong> ${justes > 1 ? u2 : u1}, ${fautes} erreur${fautes > 1 ? 's' : ''}${P ? `, en ${P.duree()}` : ''}.`,
          score, best, stars: P ? MJ.U.etoilesSerie(justes, justes + fautes) : justes >= s3 && fautes <= 1 ? 3 : justes >= s2 ? 2 : 1, onReplay: start, backHref: o.backHref
        });
      }
    }
    start();
    return () => { alive = false; stop(); };
  }

  /* Boutons-réponses : reponses = [{ html, bon }] ; onRep(bon, bouton) est appelé une seule fois */
  function choix(reponses, onRep, classe = '') {
    let fait = false;
    const vus = new Set(), liste = [];
    reponses.forEach(r => { if (!vus.has(r.html)) { vus.add(r.html); liste.push(r); } });
    const zone = h('div', { class: 'ro-choix ' + classe });
    (classe.includes('ro-ordre') ? liste : shuffle(liste)).forEach(r => {
      const bt = h('button', { class: 'ro-rep', type: 'button', html: r.html, 'aria-label': r.label || null });
      bt.addEventListener('click', () => {
        if (fait) return;
        fait = true;
        bt.classList.add(r.bon ? 'ro-bon' : 'ro-mauvais');
        if (!r.bon) zone.querySelectorAll('.ro-rep').forEach(b => { if (b._bon) b.classList.add('ro-bon'); });
        zone.classList.add('ro-fait');
        onRep(r.bon, bt);
      });
      bt._bon = r.bon;
      zone.append(bt);
    });
    return zone;
  }

  /* ----- Animation du robot sur une scène ----- */
  let anims = [];
  const NS = 'http://www.w3.org/2000/svg';
  function animer(svg, etats, o = {}) {
    const lutin = svg.querySelector('.ro-lutin'), calque = svg.querySelector('.ro-traits');
    const fs = Number(svg.dataset.fs) || 20, v = o.vitesse || 1;
    let i = 0, t0 = 0, raf = 0, stoppe = false;
    const pose = (x, y, d) => lutin && lutin.setAttribute('transform', `translate(${x} ${-y}) rotate(${d})`);
    const reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let trait = null;
    function etape(now) {
      if (stoppe) return;
      if (i >= etats.length - 1) { o.fin && o.fin(); return; }
      const a = etats[i], b = etats[i + 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y), duree = reduit ? 1 : (b.rot ? 260 + Math.abs(b.delta || 0) * 1.2 : 120 + dist * 3.2) / v;
      if (!t0) {
        t0 = now;
        if (b.trait && calque) {
          trait = document.createElementNS(NS, 'line');
          trait.setAttribute('class', 'ro-trait ro-trait-anim');
          trait.setAttribute('stroke-width', fs / 3.2);
          ['x1', 'x2'].forEach(k => trait.setAttribute(k, a.x)); ['y1', 'y2'].forEach(k => trait.setAttribute(k, -a.y));
          calque.append(trait);
        }
      }
      const p = Math.min(1, (now - t0) / duree), e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      const x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e;
      const d = b.rot ? (b.delta != null ? a.d + b.delta * e : b.d) : b.d;
      pose(x, y, d);
      if (trait) { trait.setAttribute('x2', x); trait.setAttribute('y2', -y); }
      if (p >= 1) { i++; t0 = 0; trait = null; if (b.rot) pose(b.x, b.y, b.d); }
      raf = requestAnimationFrame(etape);
    }
    raf = requestAnimationFrame(etape);
    const arreter = () => { stoppe = true; cancelAnimationFrame(raf); };
    anims.push(arreter);
    return arreter;
  }
  /* Repère : coordonnées de la scène (repère Scratch) sous le pointeur */
  function pointeur(svg, e) {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    return { x: q.x, y: -q.y };
  }

  MJ.Robot = { jeu, choix, animer, pointeur, _stopAnims() { anims.forEach(f => f()); anims = []; } };
})(window.MJ);
