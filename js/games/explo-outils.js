/* Outils communs aux mini-jeux de la jungle (3e · probabilités) :
   une partie chronométrée de 60 s avec 3 vies (jeu de réflexes)
   ou, avec « serie: 8 », une série de questions sans limite de temps ni vies (jeux de réflexion) ;
   un score avec bonus de série, un écran d'accueil et l'écran de fin.
   MJ.Explo.jeu(root, { scoreId, backHref, titre, regles: [texte…], bouton, classe, consigne, seuils: [2 étoiles, 3 étoiles], serie,
                       unite: ['défi', 'défis'], titreFin (série finie), titreTemps (60 s écoulées), tour: api => … })
   api : stage, info, fini() ;
     bon(msg)          bonne réponse (5 points seulement après un premier essai raté) ;
     essai(msg)        premier essai raté dans un jeu de réflexion : on explique et l'élève recommence ;
     faux(msg)         question ratée ;
     plus(ms, fn)      fait fn plus tard ; suivant(ms) pose la question suivante ; continuer() affiche le bouton « Question suivante »,
                       pour laisser le temps de lire la correction.
   MJ.Explo.essais(api, reponses, { classe, indice, pourquoi, fin }) : des réponses ({ html, bon, indice? }) avec deux essais ;
     indice : aide après le premier essai raté (texte, ou fonction de la réponse touchée), pourquoi : correction, fin(juste) : dernier dessin ; rate(i) : appelé après le premier essai raté. Renvoie { el, repondre(i) }.
   MJ.Explo.choix(reponses, onRep, classe) : la rangée de boutons-réponses de la fête foraine (MJ.Foire.choix). */
(function (MJ) {
  const { h, sound, endScreen } = MJ.U;
  const DUREE = 60, VIES = 3;

  function jeu(root, o) {
    MJ.U.parQuestion(o);
    let tick = 0, alive = true, minuteurs = [];
    const stop = () => { clearInterval(tick); minuteurs.forEach(clearTimeout); minuteurs = []; };

    function start() {
      stop();
      let temps = DUREE, score = 0, justes = 0, fautes = 0, vies = VIES, serie = 0, fini = false, rattrapage = false;
      const P = o.serie ? MJ.U.serie(o.serie) : null;
      const hudT = h('span', { class: 'pill' }, `⏱ ${DUREE} s`), hudS = h('span', { class: 'pill' }, 'Score : 0'), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES));
      const info = h('p', { class: 'jeu-info hz-info', 'aria-live': 'polite', html: o.consigne || '' });
      const stage = h('div', { class: 'stage fo-stage hz-stage ' + (o.classe || '') });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, ...(P ? [P.hudQ, P.hudT] : [hudT, hudV]), hudS)), stage);

      const api = {
        stage, info,
        fini: () => fini || !alive,
        bon(msg) {
          if (fini) return;
          let gain = 5;
          if (rattrapage) { fautes++; serie = 0; } else { serie++; justes++; gain = 10 + Math.min(serie - 1, 5) * 2; }
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bravo ! +${gain}</strong> ${msg || ''}`;
        },
        essai(msg) {
          if (fini) return;
          rattrapage = true; sound('bad');
          info.innerHTML = `<strong>Pas tout à fait…</strong> ${msg || ''} <strong>Essaie encore !</strong>`;
        },
        faux(msg) {
          if (fini) return;
          serie = 0; fautes++; sound('bad');
          if (!P) { vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔'; }
          info.innerHTML = `<strong>Raté !</strong> ${msg || ''}`;
          if (!P && vies <= 0) api.plus(1800, fin);
        },
        plus(ms, fn) { minuteurs.push(setTimeout(() => { if (alive && !fini) fn(); }, ms)); },
        suivant(ms) { api.plus(ms, suite); },
        continuer() {
          const bt = h('button', { class: 'btn hz-suite', onclick: () => { bt.disabled = true; suite(); } }, P && P.derniere() ? 'Voir mon score' : 'Question suivante');
          stage.append(bt); bt.focus({ preventScroll: true });
        }
      };
      function suite() {
        if (fini) return;
        rattrapage = false;
        if (P && !P.suivante()) return fin();
        if (o.consigne) info.innerHTML = o.consigne;
        o.tour(api);
      }

      const intro = h('div', { class: 'bul-start' }, h('div', { class: 'modal-card' },
        h('h2', {}, o.titre),
        ...(o.regles || []).map(r => h('p', { html: r })),
        h('p', {}, P ? P.regle : `Tu as ${VIES} vies et ${DUREE} secondes.`),
        h('button', { class: 'btn', onclick: () => { intro.remove(); jouerPartie(); } }, o.bouton || '🧭 En route !')));
      stage.append(intro);

      function jouerPartie() {
        if (P) P.demarrer();
        else tick = setInterval(() => { temps--; hudT.textContent = `⏱ ${temps} s`; if (temps <= 0) fin(); }, 1000);
        suite();
      }

      function fin() {
        if (fini) return;
        fini = true; stop(); if (P) P.stop();
        const best = MJ.Store.record(o.scoreId, score);
        const [s2, s3] = o.seuils || [5, 10], [u1, u2] = o.unite || ['réponse juste', 'réponses justes'];
        endScreen({
          title: P ? (o.titreFin || 'Expédition réussie !') : vies <= 0 ? 'Plus de vies !' : (o.titreTemps || 'La nuit tombe !'),
          message: `<strong>${justes}</strong> ${justes > 1 ? u2 : u1}${P ? ' du premier coup' : ''}, ${fautes} erreur${fautes > 1 ? 's' : ''}${P ? `, en ${P.duree()}` : ''}.`,
          score, best, stars: P ? MJ.U.etoilesSerie(justes, P.nb) : justes >= s3 && fautes <= 1 ? 3 : justes >= s2 ? 2 : 1, onReplay: start, backHref: o.backHref
        });
      }
    }
    start();
    return () => { alive = false; stop(); };
  }

  /* Réponses avec deux essais : la réponse fausse est barrée, on donne un indice, puis la correction */
  function essais(api, reponses, o = {}) {
    let rates = 0, fait = false;
    const bts = reponses.map((r, i) => h('button', { class: 'fo-rep', type: 'button', html: r.html, onclick: () => repondre(i) }));
    const el = h('div', { class: 'fo-choix ' + (o.classe || '') }, bts);
    function repondre(i) {
      if (fait || api.fini() || bts[i].disabled) return;
      const r = reponses[i];
      bts[i].classList.add(r.bon ? 'fo-bon' : 'fo-mauvais');
      if (!r.bon && !rates++) {
        bts[i].disabled = true;
        const t = r.indice || o.indice;
        if (o.rate) o.rate(i);
        return api.essai(typeof t === 'function' ? t(r) : t);
      }
      fait = true;
      bts.forEach((b, k) => { b.disabled = true; if (reponses[k].bon) b.classList.add('fo-bon'); });
      r.bon ? api.bon(o.pourquoi) : api.faux(o.pourquoi);
      if (o.fin) o.fin(r.bon);
      api.continuer();
    }
    return { el, repondre };
  }

  MJ.Explo = { jeu, essais, choix: (...a) => MJ.Foire.choix(...a) };
})(window.MJ);
