/* Outils communs aux mini-jeux du stade (6e · fractions décimales et nombres décimaux) :
   une partie chronométrée de 60 s avec 3 vies, un score avec bonus de série, un écran d'accueil et l'écran de fin.
   MJ.Stade.jeu(root, { scoreId, backHref, titre, regles: [texte…], bouton, classe, seuils: [2 étoiles, 3 étoiles],
                         unite: ['saut', 'sauts'], tour: api => … })
   api : { stage, info, fini(), bon(msg), faux(msg), plus(ms, fn) } ; tour(api) pose une nouvelle épreuve. */
(function (MJ) {
  const { h, sound, endScreen } = MJ.U;
  const DUREE = 60, VIES = 3;

  function jeu(root, o) {
    let tick = 0, alive = true, minuteurs = [];
    const stop = () => { clearInterval(tick); minuteurs.forEach(clearTimeout); minuteurs = []; };

    function start() {
      stop();
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, o.consigne || '');
      const stage = h('div', { class: 'stage st-stage ' + (o.classe || '') });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudV, hudS)), stage);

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
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔';
          info.innerHTML = `<strong>Raté !</strong> ${msg || ''}`;
          if (vies <= 0) api.plus(900, fin);
        },
        plus(ms, fn) { minuteurs.push(setTimeout(() => { if (alive && (!fini || fn === fin)) fn(); }, ms)); },
        get justes() { return justes; }
      };

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, o.titre),
        ...(o.regles || []).map(r => h('p', { html: r })),
        h('p', {}, `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, o.bouton || '🏁 Partez !')));
      stage.append(intro);

      function jouer() {
        tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        o.tour(api);
      }

      function fin() {
        if (fini) return;
        fini = true; stop();
        const best = MJ.Store.record(o.scoreId, score);
        const [s2, s3] = o.seuils || [5, 10], [u1, u2] = o.unite || ['réponse juste', 'réponses justes'];
        endScreen({
          title: vies <= 0 ? 'Plus de vies !' : 'Fin de l’épreuve !',
          message: `<strong>${justes}</strong> ${justes > 1 ? u2 : u1}, ${fautes} erreur${fautes > 1 ? 's' : ''}.`,
          score, best, stars: justes >= s3 && fautes <= 1 ? 3 : justes >= s2 ? 2 : 1, onReplay: start, backHref: o.backHref
        });
      }
    }
    start();
    return () => { alive = false; stop(); };
  }

  MJ.Stade = { jeu };
})(window.MJ);
