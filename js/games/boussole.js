/* Mini-jeu « La boussole du robot » (3e · Scratch, parties I et II : orientation, tourner).
   Un robot géant tourne sur son socle. Quatre sortes de questions rapides :
   - « s’orienter à 180 » : touche la bonne flèche ;
   - le robot regarde vers la gauche : quelle est son orientation ?
   - orienté à 90, il tourne ↻ de 90 : vers où regarde-t-il ?
   - orienté à 0, il tourne ↺ de 90 puis ↺ de 180 : quelle orientation ?
   Jeu de réflexes : 60 secondes, 3 batteries. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const DIRS = [0, 90, 180, -90];

  function mount(root, { art, scoreId, backHref }) {
    const S = MJ.Scr, { norm, fr, FLECHE, DIR } = S;
    let n = 0, cap = 90;
    const robot = d => `<svg class="ro-bous-svg" viewBox="-60 -60 120 120" aria-hidden="true">
      <circle r="54" fill="#fff" stroke="#1d2b53" stroke-width="4"/>
      ${[0, 90, 180, -90].map(a => { const r = a * Math.PI / 180; return `<text x="${44 * Math.sin(r)}" y="${-44 * Math.cos(r) + 5}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="12" fill="#1d2b53">${fr(a)}</text>`; }).join('')}
      <g class="ro-bous-rob" style="transform:rotate(${d}deg)">${S.ROBOT(1.05)}</g></svg>`;
    const fleches = (bon, cb) => MJ.Robot.choix(DIRS.map(a => ({ html: FLECHE[a], bon: a === bon, label: DIR[a] })), cb, 'ro-ordre ro-fleches');
    const nombres = (bon, cb) => MJ.Robot.choix(DIRS.map(a => ({ html: fr(a), bon: a === bon })), cb, 'ro-ordre');

    return MJ.Robot.jeu(root, {
      scoreId, backHref, classe: 'ro-boussole', titre: 'La boussole du robot', bouton: '🧭 Lancer la boussole',
      consigne: 'Réponds vite : orientation, flèche ou virage !', seuils: [8, 15], unite: ['virage réussi', 'virages réussis'],
      regles: ['Orientation : <strong>0</strong> vers le haut ↑, <strong>90</strong> vers la droite →, <strong>180</strong> vers le bas ↓, <strong>−90</strong> vers la gauche ←.',
        '« tourner ↻ » fait tourner dans le sens des aiguilles d’une montre (on <strong>ajoute</strong> les degrés), « tourner ↺ » dans l’autre sens (on les <strong>enlève</strong>).'],
      tour(api) {
        n++;
        const type = n <= 2 ? n : pick([1, 2, 3, 3, 4]);
        let q, zone, d0 = pick(DIRS), fin, msg;
        const panneau = h('div', { class: 'ro-bous-panneau' });
        const disque = h('div', { class: 'ro-bous-robot', html: robot(cap) });
        const tourneVers = d => { const g = disque.querySelector('.ro-bous-rob'); let delta = norm(d - cap); cap = cap + delta; if (g) g.style.transform = `rotate(${cap}deg)`; };
        const repondre = (bon, cible) => {
          if (api.fini()) return;
          tourneVers(cible);
          if (bon) { api.bon(msg); api.plus(900, () => this.tour(api)); } else { api.faux(msg); api.plus(2000, () => this.tour(api)); }
        };
        if (type === 1) {           // s'orienter à … : quelle flèche ?
          fin = pick(DIRS); q = `s’orienter à <span class="sb-o">${fr(fin)}</span>`;
          msg = `${fr(fin)} : ${DIR[fin]} ${FLECHE[fin]}.`;
          panneau.append(h('div', { class: 'ro-q-script', html: `<div class="sb-script"><div class="sb sb-mvt">${q}</div></div>` }), h('span', {}, 'Touche la direction du robot.'));
          zone = fleches(fin, bon => repondre(bon, fin));
        } else if (type === 2) {    // quelle orientation ?
          fin = pick(DIRS.filter(a => a !== norm(cap)));
          msg = `Il regarde ${DIR[fin]} : orientation ${fr(fin)}.`;
          setTimeout(() => tourneVers(fin), 30);
          panneau.append(h('strong', {}, 'Quelle est l’orientation du robot ?'));
          zone = nombres(fin, bon => repondre(bon, fin));
        } else if (type === 3) {    // un virage : vers où ?
          const s = pick(['droite', 'gauche']), a = pick([90, 90, 180]);
          fin = norm(d0 + (s === 'droite' ? a : -a));
          msg = `${fr(d0)} ${s === 'droite' ? '+' : '−'} ${a} → ${fr(fin)} : ${DIR[fin]}.`;
          setTimeout(() => tourneVers(d0), 30);
          panneau.append(h('div', { class: 'ro-q-script', html: S.script([{ op: 'orienter', d: d0 }, { op: s, a }]) }), h('span', {}, 'Vers où regarde le robot ensuite ?'));
          zone = fleches(fin, bon => repondre(bon, fin));
        } else {                    // deux virages : quelle orientation ?
          const t = [pick(['droite', 'gauche']), pick(['droite', 'gauche'])], a = [90, pick([90, 180])];
          fin = norm(d0 + (t[0] === 'droite' ? a[0] : -a[0]) + (t[1] === 'droite' ? a[1] : -a[1]));
          msg = `${fr(d0)} ${t[0] === 'droite' ? '+' : '−'} ${a[0]} ${t[1] === 'droite' ? '+' : '−'} ${a[1]} → ${fr(fin)} (${DIR[fin]}).`;
          setTimeout(() => tourneVers(d0), 30);
          panneau.append(h('div', { class: 'ro-q-script', html: S.script([{ op: 'orienter', d: d0 }, { op: t[0], a: a[0] }, { op: t[1], a: a[1] }]) }), h('span', {}, 'Orientation finale ?'));
          zone = nombres(fin, bon => repondre(bon, fin));
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ro-bous' }, h('div', { class: 'ro-bous-gauche' }, disque, art.img.orange ? h('img', { class: 'ro-bous-deco', src: art.img.orange, alt: '' }) : null), h('div', { class: 'ro-bous-droite' }, panneau, zone)));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.boussole = mount;
})(window.MJ);
