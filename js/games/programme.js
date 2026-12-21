/* Mini-jeu « Programme le robot » (3e · Scratch, partie II : les instructions de base).
   Pixel doit aller chercher la batterie sur le sol quadrillé de l’atelier, sans rouler dans les flaques d’huile.
   L’élève construit le script en touchant les blocs (avancer de 50, de 100, tourner ↻ ou ↺ de 90),
   puis clique sur le drapeau vert : le robot exécute le programme. Deux essais par niveau ;
   après deux échecs, on montre un programme qui marche. Les niveaux ajoutent des flaques au fil de la partie.
   Jeu de réflexion : 8 niveaux, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const DE = [-200, 200, -150, 150], PAS = 50, MAX = 10;
  const DIRS = [0, 90, 180, -90];
  const dans = (x, y) => x >= DE[0] && x <= DE[1] && y >= DE[2] && y <= DE[3];
  const cle = (x, y) => `${x},${y}`;

  /* Programme le plus court (en nombre de blocs) du départ à la cible, en évitant les flaques */
  function solution(dep, cible, flaques, blocs) {
    const vu = new Set([cle(dep.x, dep.y) + ',' + dep.d]), file = [{ ...dep, prog: [] }];
    while (file.length) {
      const e = file.shift();
      if (e.x === cible.x && e.y === cible.y) return e.prog;
      if (e.prog.length >= MAX) continue;
      for (const b of blocs) {
        let { x, y, d } = e, ok = true;
        if (b.op === 'avancer') {
          const r = d * Math.PI / 180, dx = Math.round(Math.sin(r)), dy = Math.round(Math.cos(r));
          for (let k = 0; k < b.n / PAS; k++) { x += dx * PAS; y += dy * PAS; if (!dans(x, y) || flaques.has(cle(x, y))) { ok = false; break; } }
        } else d = MJ.Scr.norm(d + (b.op === 'droite' ? 90 : -90));
        const c = cle(x, y) + ',' + d;
        if (ok && !vu.has(c)) { vu.add(c); file.push({ x, y, d, prog: [...e.prog, b] }); }
      }
    }
    return null;
  }

  function niveau(n) {
    const blocs = [{ op: 'avancer', n: 50 }, { op: 'avancer', n: 100 }, { op: 'droite', a: 90 }, { op: 'gauche', a: 90 }];
    if (n >= 6) blocs.splice(2, 0, { op: 'avancer', n: 150 });
    const nbF = n <= 2 ? 0 : n <= 4 ? 2 : n <= 6 ? 4 : 6;
    for (let essai = 0; essai < 300; essai++) {
      const dep = { x: rand(-4, 4) * PAS, y: rand(-3, 3) * PAS, d: pick(DIRS) };
      const cible = { x: rand(-4, 4) * PAS, y: rand(-3, 3) * PAS };
      const dist = Math.abs(cible.x - dep.x) + Math.abs(cible.y - dep.y);
      if (dist < 150 || dist > (n <= 3 ? 250 : 400)) continue;
      const flaques = new Set();
      while (flaques.size < nbF) {
        const fx = rand(-4, 4) * PAS, fy = rand(-3, 3) * PAS;
        if ((fx !== dep.x || fy !== dep.y) && (fx !== cible.x || fy !== cible.y)) flaques.add(cle(fx, fy));
      }
      const sol = solution(dep, cible, flaques, blocs);
      if (sol && sol.length >= (n <= 2 ? 2 : 3) && sol.length <= (n <= 3 ? 4 : 7)) {
        /* les flaques doivent gêner : sans elles, le chemin le plus court serait plus court */
        if (nbF && solution(dep, cible, new Set(), blocs).length === sol.length && Math.random() < .6) continue;
        return { dep, cible, flaques, sol, blocs };
      }
    }
    return niveau(1);
  }

  function mount(root, { scoreId, backHref }) {
    const S = MJ.Scr;
    let n = 0;
    return MJ.Robot.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ro-prog', titre: 'Programme le robot', bouton: '⚑ Démarrer l’atelier',
      consigne: 'Construis le programme, puis clique sur le drapeau vert.', unite: ['batterie récupérée', 'batteries récupérées'],
      regles: ['Touche les blocs pour construire le programme de Pixel. Touche un bloc du programme pour l’enlever.',
        'Pixel doit s’arrêter sur la <strong>batterie</strong> ⚡ sans rouler dans les <strong>flaques d’huile</strong> ni sortir de la scène. Un carreau = <strong>50 pas</strong>.',
        'Tu as deux essais par niveau.'],
      tour(api) {
        n++;
        const N = niveau(n), prog = [];
        let essais = 0, enCours = false, fini = false;
        const flaquesPts = [...N.flaques].map(k => k.split(',').map(Number));
        const dessiner = () => {
          let s = S.scene({ de: DE, pas: PAS, gradX: [-200, -100, 100, 200], gradY: [-100, 100], lutin: N.dep, cible: N.cible, depart: N.dep, classe: 'ro-scene-jeu', label: 'Le sol de l’atelier : le robot, la batterie et les flaques d’huile' });
          const fl = flaquesPts.map(([x, y]) => `<g class="ro-flaque" transform="translate(${x} ${-y})"><path d="M-20 2 q-4 -16 12 -16 q8 -8 18 0 q12 2 8 14 q4 12 -12 14 q-10 6 -20 0 q-12 -2 -6 -12 z" fill="#3b3054" opacity=".85"/><ellipse cx="-4" cy="-6" rx="6" ry="3" fill="#8f7fd6" opacity=".7"/></g>`).join('');
          return s.replace('<g class="ro-traits">', fl + '<g class="ro-traits">');
        };
        const zone = h('div', { class: 'ro-pil-scene', html: dessiner() });
        const liste = h('div', { class: 'sb-script ro-prog-liste' });
        const compteur = h('span', { class: 'ro-etiq' });
        const majListe = () => {
          liste.innerHTML = `<div class="sb sb-evt sb-hat">quand ${S.DRAPEAU} est cliqué</div>`;
          prog.forEach((b, i) => {
            const el = h('button', { class: 'ro-bloc-btn', type: 'button', title: 'Enlever ce bloc', html: S.bloc(b) });
            el.addEventListener('click', () => { if (enCours || fini) return; prog.splice(i, 1); sound('flip'); majListe(); });
            liste.append(el);
          });
          if (!prog.length) liste.append(h('div', { class: 'ro-vide' }, 'Touche les blocs ci-dessous…'));
          compteur.textContent = `${prog.length} / ${MAX} blocs`;
          go.disabled = !prog.length || enCours || fini;
        };
        const palette = h('div', { class: 'ro-palette' }, N.blocs.map(b => {
          const el = h('button', { class: 'ro-bloc-btn', type: 'button', html: S.bloc(b) });
          el.addEventListener('click', () => { if (enCours || fini || prog.length >= MAX) return; prog.push(b); sound('pop'); majListe(); });
          return el;
        }));
        const go = h('button', { class: 'btn ro-go', type: 'button', html: `${S.DRAPEAU} Exécuter` });
        const efface = h('button', { class: 'btn ghost small', type: 'button', onclick: () => { if (enCours || fini) return; prog.length = 0; majListe(); } }, 'Tout effacer');
        go.addEventListener('click', () => {
          if (!prog.length || enCours || fini || api.fini()) return;
          enCours = true; go.disabled = true; essais++;
          zone.innerHTML = dessiner();
          const svg = zone.querySelector('svg');
          const E = S.executer(prog, { ...N.dep, stylo: true });
          /* on s'arrête au premier pas interdit (flaque ou bord) */
          let stop = E.etats.length, raison = '';
          for (let i = 1; i < E.etats.length; i++) {
            const a = E.etats[i - 1], b = E.etats[i];
            if (b.rot) continue;
            const pas = Math.round(Math.hypot(b.x - a.x, b.y - a.y) / PAS);
            for (let k = 1; k <= pas; k++) {
              const x = a.x + (b.x - a.x) * k / pas, y = a.y + (b.y - a.y) * k / pas;
              if (!dans(x, y)) { raison = 'Pixel sort de la scène !'; }
              else if (N.flaques.has(cle(Math.round(x), Math.round(y)))) { raison = 'Pixel glisse dans une flaque d’huile !'; }
              if (raison) { E.etats[i] = { ...b, x, y }; stop = i + 1; break; }
            }
            if (raison) break;
          }
          const etats = E.etats.slice(0, stop), der = etats[etats.length - 1];
          MJ.Robot.animer(svg, etats, {
            fin: () => {
              enCours = false;
              const ok = !raison && der.x === N.cible.x && der.y === N.cible.y;
              if (ok) {
                fini = true;
                api.bon(`Batterie récupérée en ${prog.length} bloc${prog.length > 1 ? 's' : ''}${prog.length <= N.sol.length ? ' : programme le plus court !' : ` (le plus court en a ${N.sol.length}).`}`);
                api.plus(1800, () => this.tour(api));
              } else if (essais < 2) {
                sound('bad');
                api.info.innerHTML = `<strong>Pas encore !</strong> ${raison || `Pixel s’arrête en ${S.pt(der.x, der.y)}, la batterie est en ${S.pt(N.cible.x, N.cible.y)}.`} Corrige ton programme et réessaie.`;
                go.disabled = false;
              } else {
                fini = true;
                api.faux(`${raison || `Pixel s’arrête en ${S.pt(der.x, der.y)}.`} Un programme qui marche :`);
                api.info.append(h('div', { class: 'ro-solution', html: S.script(N.sol, { petit: true }) }));
                api.plus(5200, () => this.tour(api));
              }
              majListe();
            }
          });
        });
        majListe();
        api.info.innerHTML = `Pixel part de ${S.pt(N.dep.x, N.dep.y)}, orienté à ${S.fr(N.dep.d)}. Amène-le sur la batterie !`;
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ro-pil' },
          h('div', { class: 'ro-prog-gauche' }, h('p', { class: 'ro-etiq' }, 'Le programme de Pixel'), liste, h('div', { class: 'row ro-prog-actions' }, go, efface, compteur), h('p', { class: 'ro-etiq' }, 'Les blocs'), palette),
          zone));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.programme = mount;
})(window.MJ);
