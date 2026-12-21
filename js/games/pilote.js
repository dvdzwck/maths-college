/* Mini-jeu « Où va le robot ? » (3e · Scratch, parties I et II : se repérer, instructions de base).
   Le robot est posé sur la scène quadrillée, avec son orientation. Un petit script s’affiche :
   l’élève touche le point de la grille où le robot va s’arrêter, puis on exécute le script pour vérifier.
   Les scripts s’allongent au fil de la partie (avancer, tourner, s’orienter, ajouter à x ou à y, aller à).
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const DE = [-200, 200, -150, 150], PAS = 50;
  const DIRS = [0, 90, 180, -90];
  const dans = (x, y) => x >= DE[0] && x <= DE[1] && y >= DE[2] && y <= DE[3];

  /* Un script de nb instructions, dont tout le trajet reste sur la scène */
  function tirer(nb) {
    for (let essai = 0; essai < 400; essai++) {
      const x = rand(-3, 3) * PAS, y = rand(-2, 2) * PAS, d = pick(DIRS), bl = [];
      for (let i = 0; i < nb; i++) {
        const prec = bl[bl.length - 1], tourne = prec && (prec.op === 'droite' || prec.op === 'gauche' || prec.op === 'orienter');
        const r = Math.random();
        if (!tourne && i < nb - 1 && r < .45) bl.push({ op: pick(['droite', 'gauche']), a: pick([90, 90, 180]) });
        else if (!tourne && i < nb - 1 && nb > 2 && r < .55) bl.push({ op: 'orienter', d: pick(DIRS) });
        else if (nb > 2 && r > .88) bl.push({ op: pick(['ajx', 'ajy']), n: pick([-100, -50, 50, 100]) });
        else bl.push({ op: 'avancer', n: pick([50, 100, 100, 150]) });
      }
      if (nb >= 4 && Math.random() < .3) bl.unshift({ op: 'aller', x: rand(-2, 2) * PAS, y: rand(-1, 1) * PAS });
      if (!bl.some(b => b.op === 'avancer' || b.op === 'ajx' || b.op === 'ajy')) continue;
      const E = MJ.Scr.executer(bl, { x, y, d });
      if (E.etats.every(s => dans(s.x, s.y)) && (E.x !== x || E.y !== y)) return { x, y, d, bl, E };
    }
    return tirer(2);
  }

  function mount(root, { scoreId, backHref }) {
    const S = MJ.Scr;
    let n = 0;
    return MJ.Robot.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ro-pilote', titre: 'Où va le robot ?', bouton: '🤖 Allumer le robot',
      consigne: 'Lis le script, puis touche le point de la grille où le robot va s’arrêter.', unite: ['arrivée trouvée', 'arrivées trouvées'],
      regles: ['Le robot part de sa position, dans la direction de sa flèche orange. Un carreau = <strong>50 pas</strong>.',
        'Orientation : <strong>0</strong> vers le haut, <strong>90</strong> vers la droite, <strong>180</strong> vers le bas, <strong>−90</strong> vers la gauche. « tourner » ne déplace pas le robot.',
        'Touche le point d’arrivée : le robot exécute alors le script pour vérifier.'],
      tour(api) {
        n++;
        const nb = n <= 2 ? 2 : n <= 5 ? 3 : 4;
        const { x, y, d, bl, E } = tirer(nb);
        const scr = h('div', { class: 'ro-pil-script', html: `<p class="ro-etiq">Départ : ${S.pt(x, y)}, orienté à ${S.fr(d)}</p>` + S.script(bl) });
        const zone = h('div', { class: 'ro-pil-scene', html: S.scene({ de: DE, pas: PAS, gradX: [-200, -100, 100, 200], gradY: [-100, 100], lutin: { x, y, d }, depart: { x, y }, classe: 'ro-scene-jeu ro-cliquable', label: 'La scène quadrillée : touche le point d’arrivée du robot' }) });
        const svg = zone.querySelector('svg');
        const mire = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        mire.setAttribute('class', 'ro-mire'); mire.style.display = 'none';
        mire.innerHTML = '<circle r="14" fill="none" stroke="#e03131" stroke-width="5"/><path d="M-22 0 h12 M10 0 h12 M0 -22 v12 M0 10 v12" stroke="#e03131" stroke-width="4"/>';
        svg.append(mire);
        let fait = false;
        const suivre = e => {
          if (fait) return;
          const p = MJ.Robot.pointeur(svg, e), gx = Math.round(p.x / PAS) * PAS, gy = Math.round(p.y / PAS) * PAS;
          if (!dans(gx, gy)) { mire.style.display = 'none'; return null; }
          mire.style.display = ''; mire.setAttribute('transform', `translate(${gx} ${-gy})`);
          return { gx, gy };
        };
        svg.addEventListener('pointermove', suivre);
        svg.addEventListener('pointerleave', () => { if (!fait) mire.style.display = 'none'; });
        svg.addEventListener('click', e => {
          const c = suivre(e);
          if (!c || fait || api.fini()) return;
          fait = true; svg.classList.remove('ro-cliquable');
          const ok = c.gx === E.x && c.gy === E.y;
          api.info.textContent = 'Le robot exécute le script…';
          MJ.Robot.animer(svg, E.etats, {
            fin: () => {
              const msg = `Il s’arrête en ${S.pt(E.x, E.y)}${E.d !== d ? `, orienté à ${S.fr(E.d)}` : ''}.`;
              if (ok) { api.bon(msg); api.plus(1600, () => this.tour(api)); }
              else {
                const inv = c.gx === E.y && c.gy === E.x;
                api.faux(`${msg}${inv ? ' Tu as inversé x et y !' : ` Tu avais visé ${S.pt(c.gx, c.gy)}.`}`);
                mire.classList.add('ro-mire-faux');
                api.plus(3200, () => this.tour(api));
              }
            }
          });
        });
        api.info.textContent = 'Touche le point d’arrivée du robot.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ro-pil' }, scr, zone));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.pilote = mount;
})(window.MJ);
