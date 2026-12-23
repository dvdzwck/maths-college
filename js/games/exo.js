/* Exercice de cours (type A) : une série de questions à trous sur une grande partie du cours.
   On complète en tapant ou avec des étiquettes (glisser ou toucher). Toutes les écritures correctes sont acceptées.
   Données attendues : content.exos[game.partie]() -> [{ consigne, html, trous, etiquettes?, verifier?, pourquoi }]. */
(function (MJ) {
  const { h, sound, endScreen, glisser } = MJ.U;
  const PTS1 = 10, PTS2 = 5;

  function mount(root, { content, scoreId, backHref, game, chapitre }) {
    function start() {
      const questions = content.exos[game.partie]();
      let i = 0, score = 0, parfaits = 0;

      const hudQ = h('span', { class: 'pill' });
      const hudS = h('span', { class: 'pill' }, 'Score : 0');
      const btnCours = h('button', { class: 'btn ghost small', onclick: () => MJ.Carnet.open(chapitre, game.partie) }, '📖 Revoir le cours');
      const zone = h('div', { class: 'stage exo-board' });

      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, btnCours, h('div', { class: 'hud' }, hudQ, hudS)), zone);

      function poser() {
        const q = questions[i];
        let essai = 1, fini = false, actif = null;
        hudQ.textContent = `Question ${i + 1} / ${questions.length}`;

        // Le texte de la question, dont les {n} deviennent des champs de saisie
        const longueur = q.taille || (q.etiquettes ? Math.max(...q.etiquettes.map(e => e.length)) + 2 : 5);
        const corps = h('div', { class: 'q-corps', html: q.html.replace(/\{(\d)\}/g, (_, n) => `<input class="q-trou" data-i="${n}" size="${longueur}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse ${+n + 1}">`) });
        const champs = [...corps.querySelectorAll('.q-trou')].sort((a, b) => a.dataset.i - b.dataset.i);
        champs.forEach(c => {
          c.addEventListener('focus', () => { actif = c; });
          c.addEventListener('input', () => c.classList.remove('ok', 'ko'));
          c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); fini ? suivant() : valider(); } });
        });
        const remplir = (champ, texte) => { if (fini) return; champ.value = texte; champ.classList.remove('ok', 'ko'); const vide = champs.find(c => !c.value); actif = vide || champ; sound('pop'); };

        let banque = null;
        if (q.etiquettes) {
          banque = h('div', { class: 'q-etiquettes' }, q.etiquettes.map(e => {
            const b = h('span', { class: 'etiquette', tabindex: 0, role: 'button' }, e);
            glisser(b, {
              cibles: () => champs,
              poser: c => remplir(c, e),
              toucher: () => remplir(actif && !actif.disabled ? actif : (champs.find(c => !c.value) || champs[0]), e)
            });
            return b;
          }));
        }

        /* Touches d'aide (facultatif) : content.touches (ou q.touches pour une seule question) = [{ texte, ajoute }], pour les signes difficiles à trouver sur un téléphone */
        const aides = q.touches || content.touches;
        const touches = !q.etiquettes && aides ? h('div', { class: 'q-touches' }, aides.map(t => {
          const b = h('button', { class: 'q-touche', type: 'button' }, t.texte);
          b.addEventListener('pointerdown', e => e.preventDefault());   // le champ garde le curseur
          b.addEventListener('click', () => {
            const c = actif || champs[0];
            if (fini) return;
            c.setRangeText(t.ajoute, c.selectionStart, c.selectionEnd, 'end');
            c.focus({ preventScroll: true });
            c.dispatchEvent(new Event('input', { bubbles: true }));
          });
          return b;
        })) : null;

        const retour = h('div', { class: 'q-retour', 'aria-live': 'polite' });
        const btn = h('button', { class: 'btn', onclick: () => (fini ? suivant() : valider()) }, 'Valider');

        zone.innerHTML = '';
        zone.append(h('div', { class: 'q-carte' },
          /<[a-z]/i.test(q.consigne) ? h('p', { class: 'q-consigne', html: q.consigne }) : h('p', { class: 'q-consigne' }, q.consigne),
          corps,
          banque,
          touches,
          h('p', { class: 'q-aide' }, q.etiquettes ? 'Glisse une étiquette sur un trou, touche-la, ou tape ta réponse.' : (q.aide || content.aideSaisie || 'Tape ta réponse : fraction (3/4), décimal (0,75) ou pourcentage, selon ce qu’on demande.')),
          retour,
          h('div', { class: 'row' }, btn)));
        setTimeout(() => {
          /* La figure doit rester visible : on donne le curseur au premier trou sans faire défiler la page,
             et si la carte dépasse de l'écran, on la cale en haut (sa figure est au début). */
          if (!q.etiquettes) champs[0].focus({ preventScroll: true });
          const carte = zone.querySelector('.q-carte');
          if (carte && carte.querySelector('.q-corps svg') && carte.getBoundingClientRect().bottom > window.innerHeight) {
            const entete = document.querySelector('header');
            carte.style.scrollMarginTop = `${(entete ? entete.offsetHeight : 0) + 8}px`;
            carte.scrollIntoView({ block: 'start' });
          }
        }, 30);

        function valider() {
          const vals = champs.map(c => c.value.trim());
          if (vals.some(v => !v)) { retour.className = 'q-retour info'; retour.textContent = 'Complète tous les trous avant de valider.'; return; }
          const res = q.verifier ? q.verifier(vals) : q.trous.map((t, k) => t.check(vals[k]));
          res.forEach((r, k) => { champs[k].classList.toggle('ok', r.ok); champs[k].classList.toggle('ko', !r.ok); });
          if (res.every(r => r.ok)) {
            const gain = essai === 1 ? PTS1 : PTS2;
            score += gain; if (essai === 1) parfaits++;
            hudS.textContent = `Score : ${score}`;
            sound('good');
            terminer(`<strong>Bravo ! +${gain}</strong> ${q.pourquoi || ''}`, 'bien');
          } else if (essai === 1) {
            essai = 2; sound('bad');
            const msgs = [...new Set(res.filter(r => !r.ok && r.msg).map(r => r.msg))];
            retour.className = 'q-retour mal';
            retour.innerHTML = `Pas tout à fait. ${msgs.join(' ')} Corrige les cases en rouge et réessaie.`;
          } else {
            sound('bad');
            champs.forEach((c, k) => { if (!res[k].ok) { c.value = q.trous[k].rep; c.classList.remove('ko'); c.classList.add('corrige'); } });
            terminer(`<strong>Voici la correction.</strong> ${q.pourquoi || ''}`, 'mal');
          }
        }
        function terminer(html, ton) {
          fini = true;
          champs.forEach(c => { c.readOnly = true; });
          banque && banque.classList.add('off');
          retour.className = 'q-retour ' + ton; retour.innerHTML = html;
          btn.textContent = i + 1 < questions.length ? 'Question suivante' : 'Voir mon score';
          btn.focus();
        }
      }

      function suivant() {
        i++;
        if (i < questions.length) return poser();
        const best = MJ.Store.record(scoreId, score);
        const max = questions.length * PTS1;
        endScreen({
          title: score >= max * .8 ? 'Partie maîtrisée !' : 'Exercice terminé',
          message: `<strong>${parfaits} réponse${parfaits > 1 ? 's' : ''} sur ${questions.length}</strong> trouvée${parfaits > 1 ? 's' : ''} du premier coup.`,
          score, best, stars: score >= max * .85 ? 3 : score >= max * .6 ? 2 : 1, onReplay: start, backHref
        });
      }

      poser();
    }

    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.exo = mount;
})(window.MJ);
