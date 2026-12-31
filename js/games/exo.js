/* Exercice de cours (type A) : une série de questions à trous sur une grande partie du cours.
   On complète en tapant ou avec des étiquettes (glisser ou toucher). Toutes les écritures correctes sont acceptées.
   Données attendues : content.exos[game.partie]() -> [{ consigne, html, trous, etiquettes?, verifier?, corrigerTout?, pourquoi }].
   Question guidée : { consigne, html (la figure), etapes: [{ titre, html, trous, etiquettes?, verifier?, pourquoi }] } ;
   les étapes s'affichent l'une après l'autre et rapportent les points d'une seule question.
   Phrases à remettre dans l'ordre : { consigne, html: '', phrases: [phrases mélangées], trous: [mot attendu à chaque place], pourquoi }. */
(function (MJ) {
  const { h, sound, endScreen, glisser } = MJ.U;
  const PTS1 = 10, PTS2 = 5;

  /* L'aide sous la question montre comment écrire (« Tape une fraction, par exemple 3/4 »).
     Comme les nombres sont tirés au hasard, son exemple peut tomber sur la réponse : on retire alors l'exemple.
     Les choix proposés (« oui ou non ») et les consignes sans exemple ne changent pas. */
  const estExemple = m => /[\d²³√^/]|^[[(]?[A-Z]{2,4}[\])]?$/.test(m);
  function exemples(texte) {
    // Les parenthèses d'un calcul, comme 3(x + 2) ou (x + 3)(x − 3), ne séparent pas deux exemples
    const t = texte.replace(/(\d+|\([^()]*\))\([^()]*\)/g, c => c.replace(/\(/g, '⟮').replace(/\)/g, '⟯'));
    const morceaux = [...t.split(/[()«»…]|[:,.](?=\s|$)|\s(?:ou|puis|comme|devient)\s/), ...t.split(/[()«»…=]|[:,.](?=\s|$)|\s(?:ou|puis|et|comme)\s/)];
    return [...new Set(morceaux.filter(m => !/\bque\b/.test(m)).map(m => {
      const mots = m.trim().split(/\s+/), i = mots.findIndex(estExemple);
      return i < 0 ? '' : mots.slice(i).join(' ').replace(/⟮/g, '(').replace(/⟯/g, ')');
    }).filter(Boolean))];
  }
  const donneLaReponse = (texte, trous) => exemples(texte).some(e => trous.some(t => { try { return !!t.check && t.check(e).ok; } catch { return false; } }));
  function aideSansReponse(texte, trous) {
    if (!donneLaReponse(texte, trous)) return texte;
    const FIN = '.*?(?=, puis\\b|, ou «|\\s\\(|\\.?$)';
    const coupe = (p, debut) => p.replace(new RegExp(debut + FIN), '');
    const phrases = texte.replace(/([.!?…])\s+/g, '$1\n').split('\n').map(p => {
      const sans = p.replace(/\s+\([^()]*\)/g, g => (donneLaReponse(g, trous) ? '' : g)), nu = p.replace(/\s+\([^()]*\)/g, '');
      const essais = [p, sans, ...[sans, nu].flatMap(x => [coupe(x, '[\\s,:]*(?:\\btape )?(?:\\bpar exemple\\b|\\bcomme\\b)'), coupe(x, ',(?: et)? \\[?[A-Z]{2,3}\\]? ='), coupe(x, '\\s:\\s')])];
      return (essais.find(e => e.length > 9 && !donneLaReponse(e, trous)) || '').replace(/[\s:…]*\.?$/, '.').replace(/^\.$/, '');
    });
    return phrases.filter(Boolean).join(' ') || 'Tape ta réponse.';
  }

  /* « f( {0} ) = {1} », « A({0} ; {1}) »… : la notation ne se coupe pas en fin de ligne, elle passe entière à la ligne suivante.
     Sur un écran trop étroit pour la garder entière, elle ne se coupe qu'avant le signe =. */
  const NOTATION = /((?:<(\w+)[^<>]*>[^<>]*<\/\2>|[^\s<>(){}]*)\(\s?\{\d\}(?:\s?[;,]\s?\{\d\})?\s?\)(?:<sup>[^<]*<\/sup>)?[^\s<{]*)(\s?=\s?(?:\{\d\}|[^\s<{]+)[.,]?)?/g;
  const garderEntier = html => html.replace(NOTATION, (_, debut, balise, fin) => `<span class="q-entier"><span>${debut}</span>${fin ? ` <span>${fin.trim()}</span>` : ''}</span>`);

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
        const etapes = q.etapes || [q];
        let sansFaute = true;
        hudQ.textContent = `Question ${i + 1} / ${questions.length}`;
        const carte = h('div', { class: 'q-carte' },
          /<[a-z]/i.test(q.consigne) ? h('p', { class: 'q-consigne', html: q.consigne }) : h('p', { class: 'q-consigne' }, q.consigne),
          q.etapes ? h('div', { class: 'q-corps q-enonce', html: q.html }) : null);
        zone.innerHTML = '';
        zone.append(carte);
        etape(0);

        /* Une étape : ses trous, ses étiquettes, sa correction. Une question ordinaire n'en a qu'une ;
           avec q.etapes, l'étape réussie (ou corrigée) reste affichée et la suivante apparaît dessous. */
        function etape(n) {
          const E = etapes[n], derniere = n === etapes.length - 1;
          let essai = 1, faite = false, actif = null;

          // Le texte de la question, dont les {n} deviennent des champs de saisie
          const longueur = E.taille || (E.etiquettes ? Math.max(...E.etiquettes.map(e => e.length)) + 2 : 5);
          const corps = E.phrases
            ? h('ol', { class: 'q-corps q-ordre' }, E.trous.map((_, k) => h('li', {}, caseOrdre(k))))
            : h('div', { class: 'q-corps', html: garderEntier(E.html).replace(/\{(\d)\}/g, (_, k) => `<input class="q-trou" data-i="${k}" size="${longueur}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse ${+k + 1}">`) });
          const champs = [...corps.querySelectorAll('.q-trou')].sort((a, b) => a.dataset.i - b.dataset.i);
          champs.forEach(c => {
            c.addEventListener('focus', () => { actif = c; });
            c.addEventListener('input', () => c.classList.remove('ok', 'ko'));
            c.addEventListener('keydown', e => { if (e.key === 'Enter' && !E.phrases) { e.preventDefault(); avancer(); } });
          });
          const remplir = (champ, texte) => { if (faite) return; champ.value = texte; champ.classList.remove('ok', 'ko'); const vide = champs.find(c => !c.value); actif = vide || champ; sound('pop'); ranger(); };

          let banque = null;
          if (E.phrases || E.etiquettes) {
            banque = h('div', { class: 'q-etiquettes' + (E.phrases ? ' q-phrases' : '') }, (E.phrases || E.etiquettes).map(e => {
              const b = h('span', { class: 'etiquette', tabindex: 0, role: 'button', html: E.phrases ? e : MJ.U.esc(e) });
              b.dataset.texte = e;
              glisser(b, {
                cibles: () => champs,
                poser: c => remplir(c, e),
                toucher: () => remplir(actif && !actif.disabled && !(E.phrases && actif.value) ? actif : (champs.find(c => !c.value) || champs[0]), e)
              });
              return b;
            }));
          }
          /* Phrases à remettre dans l'ordre : chacune ne sert qu'une fois. Toucher une phrase posée la retire. */
          function ranger() { if (E.phrases) banque.querySelectorAll('.etiquette').forEach(b => { b.hidden = champs.some(c => c.value === b.dataset.texte); }); }
          function caseOrdre(k) {
            const c = h('div', { class: 'q-trou q-case', 'data-i': k, tabindex: 0, role: 'button', 'aria-label': `Phrase ${k + 1}` });
            let v = '';
            Object.defineProperty(c, 'value', { get: () => v, set: x => { v = x; c.innerHTML = x; } });
            const retirer = () => { if (faite || !v) return; c.value = ''; c.classList.remove('ok', 'ko'); actif = c; ranger(); };
            c.addEventListener('click', retirer);
            c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); retirer(); } });
            return c;
          }

          /* Touches d'aide (facultatif) : content.touches (ou q.touches pour une seule question) = [{ texte, ajoute }], pour les signes difficiles à trouver sur un téléphone */
          const aides = E.touches || content.touches;
          const touches = !banque && aides ? h('div', { class: 'q-touches' }, aides.map(t => {
            const b = h('button', { class: 'q-touche', type: 'button' }, t.texte);
            b.addEventListener('pointerdown', e => e.preventDefault());   // le champ garde le curseur
            b.addEventListener('click', () => {
              const c = actif || champs[0];
              if (faite) return;
              c.setRangeText(t.ajoute, c.selectionStart, c.selectionEnd, 'end');
              c.focus({ preventScroll: true });
              c.dispatchEvent(new Event('input', { bubbles: true }));
            });
            return b;
          })) : null;

          const aide = h('p', { class: 'q-aide' }, E.phrases ? 'Touche les phrases dans l’ordre, ou glisse-les à leur place. Touche une phrase posée pour la retirer.'
            : E.etiquettes ? 'Glisse une étiquette sur un trou, touche-la, ou tape ta réponse.'
              : aideSansReponse(E.aide || q.aide || content.aideSaisie || 'Tape ta réponse : fraction (3/4), décimal (0,75) ou pourcentage, selon ce qu’on demande.', E.trous));
          const retour = h('div', { class: 'q-retour', 'aria-live': 'polite' });
          const btn = h('button', { class: 'btn', onclick: avancer }, 'Valider');
          const btnCalc = MJ.Calc && MJ.Calc.disponible && MJ.Calc.disponible() && !E.phrases
            ? h('button', { class: 'btn ghost small q-calc', type: 'button', onclick: () => MJ.Calc.ouvrir() }, '🧮 Calculatrice') : null;
          const pied = h('div', { class: 'row' }, btnCalc, btn);

          const bloc = h('div', { class: q.etapes ? 'q-etape' : '' },
            q.etapes ? h('p', { class: 'q-etape-titre', html: `<span>Étape ${n + 1} sur ${etapes.length}</span> ${E.titre || ''}` }) : null,
            corps, banque, touches, aide, retour, pied);
          carte.append(bloc);
          setTimeout(() => {
            /* La figure doit rester visible : on donne le curseur au premier trou sans faire défiler la page,
               et si la carte dépasse de l'écran, on la cale en haut (sa figure est au début). */
            if (!banque) champs[0].focus({ preventScroll: true });
            if (n > 0) { bloc.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
            if (carte.querySelector('.q-corps svg') && carte.getBoundingClientRect().bottom > window.innerHeight) {
              const entete = document.querySelector('header');
              carte.style.scrollMarginTop = `${(entete ? entete.offsetHeight : 0) + 8}px`;
              carte.scrollIntoView({ block: 'start' });
            }
          }, 30);

          function avancer() { if (!faite) return valider(); if (derniere) return suivant(); figer(true); etape(n + 1); }
          /* L'étape terminée ne garde que ses réponses (et sa correction s'il y en a une) */
          function figer(corrigee) { [banque, touches, aide, pied, corrigee ? null : retour].forEach(x => x && x.remove()); bloc.classList.add('q-etape-faite'); }

          function valider() {
            const vals = champs.map(c => c.value.trim());
            if (vals.some(v => !v)) { retour.className = 'q-retour info'; retour.textContent = E.phrases ? 'Place toutes les phrases avant de valider.' : 'Complète tous les trous avant de valider.'; return; }
            const res = E.verifier ? E.verifier(vals) : E.trous.map((t, k) => t.check(vals[k]));
            res.forEach((r, k) => { champs[k].classList.toggle('ok', r.ok); champs[k].classList.toggle('ko', !r.ok); });
            if (res.every(r => r.ok)) {
              faite = true;
              if (essai > 1) sansFaute = false;
              sound('good');
              if (!derniere) { champs.forEach(c => { c.readOnly = true; }); figer(); etape(n + 1); return; }
              const gain = sansFaute ? PTS1 : PTS2;
              score += gain; if (sansFaute) parfaits++;
              hudS.textContent = `Score : ${score}`;
              terminer(`<strong>Bravo ! +${gain}</strong> ${E.pourquoi || ''}`, 'bien');
            } else if (essai === 1) {
              essai = 2; sound('bad');
              const msgs = [...new Set(res.filter(r => !r.ok && r.msg).map(r => r.msg))];
              retour.className = 'q-retour mal';
              retour.innerHTML = `Pas tout à fait. ${msgs.join(' ')} Corrige les cases en rouge et réessaie.`;
            } else {
              sound('bad'); sansFaute = false;
              // E.corrigerTout : plusieurs réponses justes sont possibles, on affiche alors une correction complète et cohérente
              champs.forEach((c, k) => { if (E.corrigerTout || !res[k].ok) { c.value = E.trous[k].rep; c.classList.remove('ko', 'ok'); c.classList.add('corrige'); } });
              ranger();
              terminer(`<strong>Voici la correction.</strong> ${E.pourquoi || ''}`, 'mal');
            }
          }
          function terminer(html, ton) {
            faite = true;
            champs.forEach(c => { c.readOnly = true; });
            banque && banque.classList.add('off');
            retour.className = 'q-retour ' + ton; retour.innerHTML = html;
            btnCalc && btnCalc.remove();
            btn.textContent = !derniere ? 'Étape suivante' : i + 1 < questions.length ? 'Question suivante' : 'Voir mon score';
            btn.focus();
          }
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

  mount.aideSansReponse = aideSansReponse;   // pour les vérifications automatiques
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.exo = mount;
})(window.MJ);
