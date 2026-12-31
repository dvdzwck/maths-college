/* Outils communs aux mini-jeux de la Salle d’arcade (3e · Instructions conditionnelles) :
   - MJ.Arcade.jeu : une partie chronométrée de 60 s avec 3 vies (jeux de réflexes)
     ou, avec « serie: 8 », une série de 8 questions sans limite de temps ni vies (jeux de réflexion).
     MJ.Arcade.jeu(root, { scoreId, backHref, titre, regles: [texte…], bouton, classe, consigne, seuils: [2 étoiles, 3 étoiles], serie,
                           unite: ['partie', 'parties'], tour: (api, n) => … })
     api : { stage, info, fini(), bon(msg), faux(msg), dire(html), plus(ms, fn), suite(ms) } ; tour(api, n) pose l’épreuve numéro n.
   - MJ.Arcade.trous(zone, trous, onChange) : fait de chaque case jaune (span data-t="0", "1"…) un bouton qui change de valeur
     quand on le touche. trous = [[{ html, val }…]…]. Renvoie { vals(), bloquer(), montrer(vals) }.
   - MJ.Arcade.caseJaune(i) : le HTML d’une case jaune, à placer dans un bloc MJ.Scr.
   - MJ.Arcade.animer(duree, pas, fin) : une petite animation (pas(k), k de 0 à 1), arrêtée quand on quitte le jeu. */
(function (MJ) {
  const { h, sound, endScreen } = MJ.U;
  const DUREE = 60, VIES = 3;
  let anims = new Set();
  const stopAnims = () => { anims.forEach(a => cancelAnimationFrame(a.raf)); anims = new Set(); };

  function jeu(root, o) {
    MJ.U.parQuestion(o);
    let tick = 0, alive = true, minuteurs = [];
    const stop = () => { clearInterval(tick); minuteurs.forEach(clearTimeout); minuteurs = []; stopAnims(); };

    function start() {
      stop();
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false, n = 0;
      const P = o.serie ? MJ.U.serie(o.serie) : null;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '👾'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, o.consigne || '');
      const stage = h('div', { class: 'stage ar-stage ' + (o.classe || '') });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, ...(P ? [P.hudQ, P.hudT] : [hudT, hudV]), hudS)), stage);

      const api = {
        stage, info,
        fini: () => fini || !alive,
        dire(html) { info.innerHTML = html; },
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
          vies--; hudV.textContent = vies > 0 ? '👾'.repeat(vies) : '💀';
          info.innerHTML = `<strong>Raté !</strong> ${msg || ''}`;
        },
        plus(ms, fn) { minuteurs.push(setTimeout(() => { if (alive && !fini) fn(); }, ms)); },
        /* Épreuve suivante, ou fin de la partie */
        suite(ms) { api.plus(ms, (P && P.derniere()) || (!P && vies <= 0) ? fin : tour); }
      };
      function tour() { if (P) P.suivante(); n++; o.tour(api, n); }

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, o.titre),
        ...(o.regles || []).map(r => h('p', { html: r })),
        h('p', {}, P ? P.regle : `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => {
          intro.remove();
          if (P) P.demarrer(); else tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
          tour();
        } }, o.bouton || '🕹️ Insérer un jeton')));
      stage.append(intro);

      function fin() {
        if (fini) return;
        fini = true; stop(); if (P) P.stop();
        const best = MJ.Store.record(o.scoreId, score);
        const [s2, s3] = o.seuils || [4, 8], [u1, u2] = o.unite || ['réponse juste', 'réponses justes'];
        endScreen({
          title: P ? 'Partie terminée !' : vies <= 0 ? 'Game over !' : 'Fin du chrono !',
          message: `<strong>${justes}</strong> ${justes > 1 ? u2 : u1}, ${fautes} erreur${fautes > 1 ? 's' : ''}${P ? `, en ${P.duree()}` : ''}.`,
          score, best, stars: P ? MJ.U.etoilesSerie(justes, justes + fautes) : justes >= s3 && fautes <= 1 ? 3 : justes >= s2 ? 2 : 1, onReplay: start, backHref: o.backHref
        });
      }
    }
    start();
    return () => { alive = false; stop(); };
  }

  const caseJaune = i => `<span class="ar-case" data-t="${i}"></span>`;
  function trous(zone, liste, onChange = () => {}) {
    const etat = liste.map(() => -1);
    const boutons = liste.map((opts, i) => {
      const bt = h('button', { class: 'ar-trou', type: 'button', 'aria-label': `Case ${i + 1} : à choisir` }, '?');
      bt.addEventListener('click', () => {
        if (bt.disabled) return;
        etat[i] = (etat[i] + 1) % opts.length; bt.innerHTML = opts[etat[i]].html; bt.classList.add('ar-plein');
        bt.setAttribute('aria-label', `Case ${i + 1} : ${bt.textContent}`);
        sound('flip'); onChange(etat.every(e => e >= 0));
      });
      zone.querySelector(`.ar-case[data-t="${i}"]`).append(bt);
      return bt;
    });
    return {
      vals: () => etat.map((e, i) => (e < 0 ? undefined : liste[i][e].val)),
      bloquer(b = true) { boutons.forEach(x => { x.disabled = b; }); },
      montrer(vals) { boutons.forEach((x, i) => { const k = liste[i].find(op => op.val === vals[i]); x.innerHTML = k.html; x.classList.add('ar-plein', 'ar-corrige'); }); }
    };
  }

  function animer(duree, pas, fin) {
    const reduit = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const D = reduit ? 1 : duree, a = { raf: 0 };
    let t0 = 0;
    const boucle = t => {
      if (!t0) t0 = t;
      const k = Math.min(1, (t - t0) / D);
      pas(k);
      if (k < 1) a.raf = requestAnimationFrame(boucle); else { anims.delete(a); fin && fin(); }
    };
    anims.add(a); a.raf = requestAnimationFrame(boucle);
  }

  MJ.Arcade = { jeu, trous, caseJaune, animer };
})(window.MJ);
