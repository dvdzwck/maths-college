/* Mini-jeu « L’oscilloscope » (3e · fonctions, partie III : la représentation graphique).
   L’écran du robot affiche la courbe d’une fonction f. On répond en touchant les axes :
   - l’image de a : toucher la bonne valeur sur l’axe des ordonnées ;
   - les antécédents de b : toucher TOUTES les bonnes valeurs sur l’axe des abscisses (ou « Aucun antécédent ») ;
   - le point (a ; b) est-il sur la courbe ? oui ou non.
   Après chaque réponse, les pointillés de lecture s’affichent. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const NS = 'http://www.w3.org/2000/svg';
  const REP = { xmin: -3, xmax: 5, ymin: -2, ymax: 6, ux: 44, fondCol: '#0f2a2a', grilleCol: '#1f5a4f', axeCol: '#c8ffe8', classe: 'in-oscillo-svg' };

  function mount(root, { art, scoreId, backHref }) {
    const { nb, v, fde, pointsCourbe, antecedentsPoints, cheminCourbe } = MJ.Fn;
    let n = 0;
    function courbe() {
      for (;;) {
        const P = pointsCourbe(-3, 5, -2, 5);
        const bs = shuffle([-2, -1, 0, 1, 2, 3, 4, 5, 6]).filter(b => antecedentsPoints(P, b) !== null);
        if (bs.length >= 2) return { P, bs };
      }
    }
    return MJ.Atelier.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'in-oscillo', titre: 'L’oscilloscope', bouton: '📈 Allumer l’écran',
      consigne: 'Lis sur la courbe en touchant les axes.', unite: ['lecture juste', 'lectures justes'],
      regles: [`<strong>Image</strong> de a : pars de a sur l’axe des <strong>abscisses</strong>, monte (ou descends) jusqu’à la courbe, puis touche la valeur sur l’axe des <strong>ordonnées</strong>.`,
        `<strong>Antécédents</strong> de b : pars de b sur l’axe des <strong>ordonnées</strong>, suis l’horizontale et touche sur l’axe des abscisses <strong>tous</strong> les points où elle coupe la courbe.`],
      tour(api) {
        n++;
        const { P, bs } = courbe();
        const type = n <= 2 ? (n === 1 ? 'image' : 'ant') : pick(['image', 'ant', 'ant', 'point']);
        const R = MJ.Repere(REP);
        /* Zones à toucher sur les axes */
        let zones = '';
        if (type === 'image') for (let y = REP.ymin; y <= REP.ymax; y++) zones += `<rect class="in-zone" data-y="${y}" x="${R.X(0) - 22}" y="${R.Y(y) - R.uy / 2}" width="44" height="${R.uy}" rx="8"/>`;
        if (type === 'ant') for (let x = REP.xmin; x <= REP.xmax; x++) zones += `<rect class="in-zone" data-x="${x}" x="${R.X(x) - R.ux / 2}" y="${R.Y(0) - 20}" width="${R.ux}" height="40" rx="8"/>`;
        const svgTxt = R.svg(`<path d="${cheminCourbe(R, P)}" fill="none" stroke="#6dff9e" stroke-width="4" stroke-linecap="round" class="in-trace"/>` +
          `<text x="${R.X(P[P.length - 1][0]) - 6}" y="${R.Y(P[P.length - 1][1]) - 12}" font-family="STIX Two Text, serif" font-style="italic" font-weight="700" font-size="18" fill="#6dff9e" text-anchor="end">C<tspan font-size="12" baseline-shift="sub">f</tspan></text>` +
          `<g class="in-lectures"></g>${zones}`);
        const ecran = h('div', { class: 'in-ecran-oscillo', html: svgTxt });
        const svg = ecran.querySelector('svg'), lectures = svg.querySelector('.in-lectures');
        const trait = (d, col) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', col); p.setAttribute('stroke-width', '2.5'); p.setAttribute('stroke-dasharray', '6 4'); lectures.append(p); };
        const rond = (x, y, col) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', R.X(x)); c.setAttribute('cy', R.Y(y)); c.setAttribute('r', 6); c.setAttribute('fill', col); lectures.append(c); };
        const lireImage = (a, b) => { trait(`M${R.X(a)} ${R.Y(0)} V${R.Y(b)} H${R.X(0)}`, '#ffd166'); rond(a, b, '#ffd166'); };
        const lireAnt = (b, xs) => { trait(`M${R.X(REP.xmin)} ${R.Y(b)} H${R.X(REP.xmax)}`, '#ffd166'); xs.forEach(x => { trait(`M${R.X(x)} ${R.Y(b)} V${R.Y(0)}`, '#ffd166'); rond(x, b, '#ffd166'); }); };
        const panneau = h('div', { class: 'in-panneau-q' });
        const bas = h('div', { class: 'in-choix' });
        let fait = false;
        const fin = (bon, msg) => {
          if (fait || api.fini()) return; fait = true;
          ecran.classList.add('in-fige');
          if (bon) { api.bon(msg); api.plus(2000, () => this.tour(api)); } else { api.faux(msg); api.plus(3600, () => this.tour(api)); }
        };

        if (type === 'image') {
          const [a, b] = pick(P.filter(p => p[0] !== 0));
          panneau.append(h('small', {}, 'Touche la réponse sur l’axe vertical'), h('strong', { html: `${fde('f', a)} = ?` }));
          svg.querySelectorAll('.in-zone').forEach(z => z.addEventListener('click', () => {
            if (fait) return;
            const y = +z.dataset.y;
            z.classList.add(y === b ? 'in-zone-bon' : 'in-zone-faux');
            lireImage(a, b);
            fin(y === b, y === b ? `On part de ${nb(a)} sur l’axe des abscisses, on rejoint la courbe et on lit ${nb(b)} : ${fde('f', a)} = ${nb(b)}.`
              : y === a ? `${nb(a)} est le nombre de départ ! On lit l’image sur l’axe des ordonnées : ${fde('f', a)} = ${nb(b)}.` : `Suis les pointillés : ${fde('f', a)} = ${nb(b)}.`);
          }));
        } else if (type === 'ant') {
          const b = bs[0], ant = antecedentsPoints(P, b), choisis = new Set();
          panneau.append(h('small', {}, 'Touche sur l’axe horizontal tous les antécédents'), h('strong', { html: `Antécédents de ${nb(b)} par ${v('f')} ?` }));
          svg.querySelectorAll('.in-zone').forEach(z => z.addEventListener('click', () => {
            if (fait) return;
            const x = +z.dataset.x;
            if (choisis.has(x)) { choisis.delete(x); z.classList.remove('in-zone-choix'); } else { choisis.add(x); z.classList.add('in-zone-choix'); }
            btnAucun.classList.remove('in-choisi'); sound('pop');
          }));
          const btnAucun = h('button', { class: 'in-rep in-aucun', type: 'button' }, 'Aucun antécédent');
          const btnOk = h('button', { class: 'btn', type: 'button' }, 'Valider');
          btnAucun.addEventListener('click', () => { if (fait) return; choisis.clear(); svg.querySelectorAll('.in-zone').forEach(z => z.classList.remove('in-zone-choix')); btnAucun.classList.toggle('in-choisi'); });
          btnOk.addEventListener('click', () => {
            if (fait) return;
            const aucun = btnAucun.classList.contains('in-choisi');
            if (!aucun && !choisis.size) { api.info.textContent = 'Touche au moins un nombre sur l’axe horizontal, ou « Aucun antécédent ».'; return; }
            lireAnt(b, ant);
            svg.querySelectorAll('.in-zone').forEach(z => { const x = +z.dataset.x; if (ant.includes(x)) z.classList.add('in-zone-bon'); else if (choisis.has(x)) z.classList.add('in-zone-faux'); });
            const juste = ant.length ? (!aucun && choisis.size === ant.length && ant.every(x => choisis.has(x))) : aucun;
            const msg = ant.length ? `L’horizontale d’ordonnée ${nb(b)} coupe la courbe en ${ant.length} point${ant.length > 1 ? 's' : ''} : antécédent${ant.length > 1 ? 's' : ''} ${ant.map(nb).join(' et ')}.` : `L’horizontale d’ordonnée ${nb(b)} ne coupe pas la courbe : aucun antécédent.`;
            fin(juste, msg + (!juste && ant.length > 1 && [...choisis].some(x => ant.includes(x)) ? ' Il fallait les trouver tous !' : ''));
          });
          bas.append(btnAucun, btnOk);
        } else {
          const [a, b0] = pick(P.slice(1, -1)), sur = Math.random() < .5;
          const b = sur ? b0 : b0 + pick([-2, -1, 1, 2]);
          panneau.append(h('small', {}, 'Contrôle qualité'), h('strong', { html: `Le point (${nb(a)} ; ${nb(b)}) est-il sur la courbe ?` }));
          const z = MJ.Atelier.choix([{ html: 'oui', bon: sur }, { html: 'non', bon: !sur }], bon => {
            lireImage(a, b0); rond(a, b, sur ? '#6dff9e' : '#ff6b6b');
            fin(bon, sur ? `${fde('f', a)} = ${nb(b)} : le point est bien sur la courbe.` : `${fde('f', a)} = ${nb(b0)}, pas ${nb(b)} : le point n’est pas sur la courbe.`);
          });
          bas.append(z);
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'in-oscillo-tete' }, h('img', { class: 'in-robot-ecran', src: art.img.robotEcran, alt: '' }), panneau), ecran, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.oscillo = mount;
})(window.MJ);
