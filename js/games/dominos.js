/* Jeu « Dominos » : raccrocher des dominos dont les moitiés qui se touchent désignent le même nombre,
   écrit de deux façons différentes (fraction, fraction égale, décimal, pourcentage, pizza, quotient…).
   On glisse un domino au bout de la chaîne, ou on le touche. Un domino intrus ne va nulle part.
   Après deux erreurs au même endroit, le bon domino brille (aide).
   Données attendues : content.dominos(nb, intrus) -> { depart, main, aPoser, repere? } (repere : HTML des figures à garder sous les yeux). */
(function (MJ) {
  const { h, sound, endScreen, glisser } = MJ.U;

  const domino = d => h('div', { class: 'domino' },
    h('div', { class: 'dom-half' + (d.g.pic ? ' pic' : ''), html: d.g.html }),
    h('div', { class: 'dom-half' + (d.d.pic ? ' pic' : ''), html: d.d.html }));

  function mount(root, { content, scoreId, backHref }) {
    let timer = null, attente = 0;

    function start() {
      clearInterval(timer); timer = null; clearTimeout(attente);
      const data = content.dominos(6, 1);
      const T = Object.assign({ consigne: 'Accroche au bout de la chaîne le domino dont la moitié gauche vaut le même nombre.', faux: 'Les deux moitiés qui se touchent ne valent pas le même nombre.' }, content.dominosTextes);
      let bout = data.depart.vd, poses = 0, erreurs = 0, ratesIci = 0, secondes = 0;

      const hudP = h('span', { class: 'pill' }, `Posés : 0 / ${data.aPoser}`);
      const hudE = h('span', { class: 'pill' }, 'Erreurs : 0');
      const hudT = h('span', { class: 'pill' }, '⏱ 0 s');
      const info = h('p', { style: 'margin:0;font-weight:700;min-height:1.5em', 'aria-live': 'polite' }, T.consigne);
      const slot = h('div', { class: 'dom-slot', 'aria-label': 'Bout de la chaîne' }, '?');
      const chaine = h('div', { class: 'dom-chain en-cours' }, h('div', { class: 'dom-wrap first' }, domino(data.depart)), slot);
      /* Figures de référence (facultatif) : elles restent visibles pendant toute la partie */
      const repere = data.repere ? h('div', { class: 'dom-repere', html: data.repere }) : null;
      const entete = document.querySelector('header');
      if (repere && entete) repere.style.top = `${entete.offsetHeight + 4}px`;   // sous le bandeau du site
      if (!repere && entete) chaine.style.top = `${entete.offsetHeight + 4}px`;       // le bout de la chaîne reste visible
      const main = h('div', { class: 'dom-hand' }), pieces = [];

      data.main.forEach(d => {
        const el = h('div', { class: 'dom-wrap', tabindex: 0, role: 'button', 'aria-label': 'Domino' }, domino(d));
        glisser(el, { cibles: () => [slot], poser: () => essayer(d, el), toucher: () => essayer(d, el) });
        pieces.push({ d, el });
        main.append(el);
      });

      function essayer(d, el) {
        if (poses === data.aPoser) return;   // chaîne finie : on laisse seulement le temps de la regarder
        if (!timer) timer = setInterval(() => { secondes++; hudT.textContent = `⏱ ${secondes} s`; }, 1000);
        if (d.vg === bout) {
          sound('good');
          el.classList.add('pose'); el.classList.remove('aide'); el.removeAttribute('tabindex');
          chaine.insertBefore(el, slot);
          const clone = el.cloneNode(true); el.replaceWith(clone);      // plus déplaçable une fois posé
          bout = d.vd; poses++; ratesIci = 0;
          hudP.textContent = `Posés : ${poses} / ${data.aPoser}`;
          info.textContent = poses < data.aPoser ? 'Bien accroché ! Cherche le suivant.' : '';
          if (poses === data.aPoser) finir();
        } else {
          sound('bad');
          erreurs++; ratesIci++; hudE.textContent = `Erreurs : ${erreurs}`;
          el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
          info.textContent = d.intrus ? 'Ce domino est un intrus : sa moitié gauche ne se raccroche nulle part…' : T.faux;
          if (ratesIci === 2) {
            const bon = pieces.find(p => !p.d.intrus && p.d.vg === bout);
            if (bon) { bon.el.classList.add('aide'); info.textContent += ' Un coup de pouce : le bon domino brille.'; }
          }
        }
      }

      function finir() {
        clearInterval(timer); timer = null;
        slot.remove(); chaine.classList.remove('en-cours');
        info.textContent = 'Et voilà le dernier domino : la chaîne est complète !';
        chaine.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const score = Math.max(0, 80 - erreurs * 5 + Math.max(0, 60 - secondes) / 2 | 0);
        const best = MJ.Store.record(scoreId, score);
        /* Le dernier domino se pose sous les yeux de l'élève avant l'écran de fin */
        attente = setTimeout(() => endScreen({
          title: 'Chaîne complète !',
          message: erreurs === 0 ? 'Aucune erreur, quel œil de lynx !' : `Tu as fait <strong>${erreurs} erreur${erreurs > 1 ? 's' : ''}</strong> en ${secondes} secondes.`,
          score, best, stars: erreurs === 0 ? 3 : erreurs <= 2 ? 2 : 1, onReplay: start, backHref
        }), 2500);
      }

      root.innerHTML = '';
      root.append(
        h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudP, hudE, hudT)),
        h('div', { class: 'stage dom-board' + (repere ? ' avec-repere' : '') }, repere, chaine, h('p', { class: 'dom-label' }, 'Ta pioche'), main));
    }

    start();
    return () => { clearInterval(timer); clearTimeout(attente); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.dominos = mount;
})(window.MJ);
