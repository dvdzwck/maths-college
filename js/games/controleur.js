/* Mini-jeu « Le contrôleur » (6e · notations et codage).
   Chaque voyageur tend un billet : une figure et une affirmation comme « (AB) ⊥ (CD) ».
   Le contrôleur tamponne : « C'est sûr » (le codage le prouve), « Ça semble seulement » (pas de codage)
   ou « C'est faux ». 12 billets, 3 vies, bonus de rapidité. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { fig, dir } = MJ.Geo;
  const BILLETS = 12, VIES = 3;
  const NOMS = [['(AB)', '(CD)'], ['(d1)', '(d2)'], ['(d)', '(d’)'], ['(EF)', '(GH)'], ['(xy)', '(zt)']];
  const SYMB = { perp: '⊥', para: '//' };

  /* Fabrique un billet : { svg, affirmation, rep: 'sur' | 'semble' | 'faux', why } */
  function billet() {
    const [n1, n2] = pick(NOMS);
    const cas = pick(['perpCode', 'perpNonCode', 'paraVue', 'paraProuve', 'fauxSec', 'fauxPara', 'fauxPerp', 'perpCode']);
    const a = rand(-30, 30), c = [120, 80];
    const d1 = { x: c[0], y: c[1], a, nom: n1 }, aff = s => `${n1} ${SYMB[s]} ${n2}`;
    const par = off => { const u = dir(a); return { x: c[0] - u[1] * off, y: c[1] + u[0] * off, a, nom: n2, cote: -1 }; };
    switch (cas) {
      case 'perpCode': return { svg: fig({ w: 240, h: 160, droites: [d1, { x: c[0], y: c[1], a: a + 90, nom: n2, cote: -1 }], codes: [[0, 1]], classe: 'ctl-svg' }), affirmation: aff('perp'), rep: 'sur', why: 'L’angle droit est codé : on peut affirmer que les droites sont perpendiculaires.' };
      case 'perpNonCode': return { svg: fig({ w: 240, h: 160, droites: [d1, { x: c[0], y: c[1], a: a + 90, nom: n2, cote: -1 }], classe: 'ctl-svg' }), affirmation: aff('perp'), rep: 'semble', why: 'Pas de petit carré : elles semblent perpendiculaires, il faut vérifier avec l’équerre.' };
      case 'paraVue': return { svg: fig({ w: 240, h: 160, droites: [d1, par(pick([-40, 40]))], classe: 'ctl-svg' }), affirmation: aff('para'), rep: 'semble', why: 'Rien ne le prouve sur la figure : elles semblent parallèles. Il faudrait des angles droits codés avec une même droite.' };
      case 'paraProuve': {
        const d2 = par(44), t = { x: c[0] + 10, y: c[1] + 20, a: a + 90, nom: '', col: '#2c7a4b' };
        return { svg: fig({ w: 240, h: 160, droites: [d1, d2, t], codes: [[0, 2], [1, 2]], classe: 'ctl-svg' }), affirmation: aff('para'), rep: 'sur', why: 'Les deux droites sont perpendiculaires à la droite verte (angles codés) : elles sont parallèles, c’est la propriété 2.' };
      }
      case 'fauxSec': return { svg: fig({ w: 240, h: 160, droites: [d1, { x: c[0], y: c[1], a: a + pick([-1, 1]) * rand(35, 55), nom: n2, cote: -1 }], classe: 'ctl-svg' }), affirmation: aff(pick(['perp', 'para'])), rep: 'faux', why: 'Ces droites se coupent sans angle droit : elles sont sécantes, ni perpendiculaires ni parallèles.' };
      case 'fauxPara': return { svg: fig({ w: 240, h: 160, droites: [d1, par(pick([-42, 42]))], classe: 'ctl-svg' }), affirmation: aff('perp'), rep: 'faux', why: 'Ces droites ne se coupent pas : elles ne peuvent pas être perpendiculaires.' };
      default: return { svg: fig({ w: 240, h: 160, droites: [d1, { x: c[0], y: c[1], a: a + 90, nom: n2, cote: -1 }], codes: [[0, 1]], classe: 'ctl-svg' }), affirmation: aff('para'), rep: 'faux', why: 'Le codage montre un angle droit : les droites sont perpendiculaires, pas parallèles.' };
    }
  }

  function mount(root, { scoreId, backHref }) {
    let timer = 0;
    function start() {
      clearInterval(timer);
      let n = 0, vies = VIES, score = 0, justes = 0, fini = false, courant = null, t0 = 0;
      const hudN = h('span', { class: 'pill' }), hudV = h('span', { class: 'pill' }, '❤️'.repeat(VIES)), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' }, 'Lis le billet et tamponne-le.');
      const ticket = h('div', { class: 'ctl-billet' });
      const tampons = [
        ['sur', '✔ C’est sûr', 'ctl-sur'], ['semble', '≈ Ça semble seulement', 'ctl-semble'], ['faux', '✘ C’est faux', 'ctl-faux']
      ].map(([id, txt, cls]) => h('button', { class: 'ctl-tampon ' + cls, onclick: () => tamponner(id) }, txt));
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudN, hudV, hudS)),
        h('div', { class: 'stage ctl-board' }, h('div', { class: 'ctl-guichet' }, ticket), h('div', { class: 'ctl-tampons' }, tampons)));

      function suivant() {
        if (vies <= 0 || n >= BILLETS) return fin();
        n++; hudN.textContent = `Billet ${n} / ${BILLETS}`;
        courant = billet();
        ticket.classList.remove('ctl-ok', 'ctl-ko'); ticket.removeAttribute('data-tampon');
        ticket.innerHTML = `<div class="ctl-entete">🎫 Billet n° ${String(rand(100, 999))}</div>${courant.svg}<div class="ctl-aff">Le voyageur affirme : <strong>${courant.affirmation}</strong></div>`;
        tampons.forEach(b => { b.disabled = false; });
        t0 = performance.now();
      }
      function tamponner(id) {
        if (fini || !courant) return;
        tampons.forEach(b => { b.disabled = true; });
        const ok = id === courant.rep, sec = (performance.now() - t0) / 1000;
        ticket.dataset.tampon = { sur: 'SÛR', semble: 'SEMBLE', faux: 'FAUX' }[id];
        ticket.classList.add(ok ? 'ctl-ok' : 'ctl-ko');
        if (ok) {
          justes++; const gain = 10 + Math.max(0, Math.round(10 - sec));
          score += gain; hudS.textContent = `Score : ${score}`; sound('good');
          info.innerHTML = `<strong>Bien contrôlé ! +${gain}</strong> ${courant.why}`;
        } else {
          vies--; hudV.textContent = vies > 0 ? '❤️'.repeat(vies) : '💔'; sound('bad');
          info.innerHTML = `<strong>Erreur de contrôle.</strong> ${courant.why}`;
        }
        courant = null;
        setTimeout(suivant, ok ? 1400 : 2800);
      }
      function fin() {
        fini = true;
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: vies <= 0 ? 'Fin du service…' : 'Tous les billets sont contrôlés !',
          message: `<strong>${justes}</strong> billet${justes > 1 ? 's' : ''} bien contrôlé${justes > 1 ? 's' : ''} sur ${n}.`,
          score, best, stars: justes >= 11 ? 3 : justes >= 8 ? 2 : 1, onReplay: start, backHref
        });
      }
      suivant();
    }
    start();
    return () => clearInterval(timer);
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.controleur = mount;
})(window.MJ);
