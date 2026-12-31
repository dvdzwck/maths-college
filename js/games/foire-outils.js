/* Outils communs aux mini-jeux de la fête foraine (3e · statistiques) :
   une partie chronométrée de 60 s avec 3 vies (jeux de réflexes)
   ou, avec « serie: 8 », une série de 8 questions sans limite de temps ni vies (jeux de réflexion) ;
   un score avec bonus de série, un écran d'accueil et l'écran de fin.
   MJ.Foire.jeu(root, { scoreId, backHref, titre, regles: [texte…], bouton, classe, consigne, seuils: [2 étoiles, 3 étoiles], serie,
                        unite: ['partie', 'parties'], titreFin (série), titreTemps (60 s écoulées), tour: api => … })
   api : { stage, info, fini(), bon(msg), faux(msg), plus(ms, fn) } ; tour(api) pose une nouvelle épreuve.
   MJ.Foire.choix(api, reponses, onOk) : une rangée de boutons-réponses ({ html, bon }) ; la bonne s'allume en vert. */
(function (MJ) {
  const { h, sound, endScreen, shuffle } = MJ.U;
  const DUREE = 60, VIES = 3;

  function jeu(root, o) {
    MJ.U.parQuestion(o);
    let tick = 0, alive = true, minuteurs = [];
    const stop = () => { clearInterval(tick); minuteurs.forEach(clearTimeout); minuteurs = []; };

    function start() {
      stop();
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false;
      /* o.serie = nombre de questions : jeu de réflexion, sans limite de temps ni vies (chrono seulement indicatif) */
      const P = o.serie ? MJ.U.serie(o.serie) : null, termine = () => P && P.derniere();   // une question = un appel à api.plus(…, tour suivant)
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, o.consigne || '');
      const stage = h('div', { class: 'stage fo-stage ' + (o.classe || '') });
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
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔';
          info.innerHTML = `<strong>Raté !</strong> ${msg || ''}`;
          if (!P && vies <= 0) api.plus(900, fin);
        },
        plus(ms, fn) {
          if (termine()) fn = fin;   // série finie : la question suivante laisse la place à l'écran de fin
          else if (P && fn !== fin) { const f = fn; fn = () => { P.suivante(); f(); }; }
          minuteurs.push(setTimeout(() => { if (alive && (!fini || fn === fin)) fn(); }, ms));
        }
      };

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, o.titre),
        ...(o.regles || []).map(r => h('p', { html: r })),
        h('p', {}, P ? P.regle : `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouer(); } }, o.bouton || '🎟️ C’est parti !')));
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
          title: P ? (o.titreFin || 'Série terminée !') : vies <= 0 ? 'Plus de vies !' : (o.titreTemps || 'Le stand ferme !'),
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
    const zone = h('div', { class: 'fo-choix ' + classe });
    shuffle(liste).forEach(r => {
      const bt = h('button', { class: 'fo-rep', type: 'button', html: r.html });
      bt.addEventListener('click', () => {
        if (fait) return;
        fait = true;
        bt.classList.add(r.bon ? 'fo-bon' : 'fo-mauvais');
        if (!r.bon) zone.querySelectorAll('.fo-rep').forEach(b => { if (b._bon) b.classList.add('fo-bon'); });
        zone.classList.add('fo-fait');
        onRep(r.bon, bt);
      });
      bt._bon = r.bon;
      zone.append(bt);
    });
    return zone;
  }

  MJ.Foire = { jeu, choix };
})(window.MJ);
