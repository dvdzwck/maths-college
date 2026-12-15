/* Mini-jeu « Le train des déductions » (6e · propriétés des droites parallèles et perpendiculaires).
   Une chaîne de droites est donnée, par exemple (d1) ⊥ (d2), (d2) // (d3), (d3) ⊥ (d4).
   Chaque wagon est une déduction : on choisit ⊥ ou //, puis la propriété du cours qui le justifie.
   Un wagon juste s'accroche au train ; trois trains à compléter. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, endScreen } = MJ.U;
  const { fig } = MJ.Geo;
  const TRAINS = 3;
  const SYMB = { perp: '⊥', para: '//' };
  const PROPS = [
    { id: 'P1', txt: 'Si deux droites sont parallèles à une même droite, alors elles sont parallèles entre elles.' },
    { id: 'P2', txt: 'Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles entre elles.' },
    { id: 'P3', txt: 'Si deux droites sont parallèles et si une troisième est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre.' }
  ];
  const quelle = (r1, r2) => (r1 === 'para' && r2 === 'para' ? 'P1' : r1 === 'perp' && r2 === 'perp' ? 'P2' : 'P3');
  const COUL = ['#d6336c', '#1d6fa3', '#2c7a4b', '#e8590c', '#7048e8'];

  function mount(root, { scoreId, backHref }) {
    function start() {
      let train = 0, score = 0, erreurs = 0, justesDuPremierCoup = 0;
      const hudT = h('span', { class: 'pill' }), hudS = h('span', { class: 'pill' }, 'Score : 0');
      const info = h('p', { class: 'jeu-info', 'aria-live': 'polite' });
      const donnees = h('div', { class: 'ded-donnees' });
      const figure = h('div', { class: 'ded-fig' });
      const convoi = h('div', { class: 'ded-convoi' });
      const poste = h('div', { class: 'ded-poste' });
      root.innerHTML = '';
      root.append(h('div', { class: 'game-head' }, info, h('div', { class: 'hud' }, hudT, hudS)),
        h('div', { class: 'stage ded-board' }, h('div', { class: 'ded-haut' }, donnees, figure), convoi, poste));

      function nouveauTrain() {
        train++;
        hudT.textContent = `Train ${train} / ${TRAINS}`;
        const n = train === 1 ? 4 : 5;
        const rels = Array.from({ length: n - 1 }, () => pick(['perp', 'para']));
        if (rels.every(r => r === rels[0])) rels[1] = rels[0] === 'perp' ? 'para' : 'perp';
        donnees.innerHTML = `<h3>Le chef de gare sait que :</h3><p>${rels.map((r, k) => `<span class="nowrap">(d${k + 1}) ${SYMB[r]} (d${k + 2})</span>`).join(' ; ')}</p>`;
        // figure : chaque ⊥ fait tourner de 90°, chaque // garde la direction
        const base = rand(-20, 20); const ori = [0]; rels.forEach(r => ori.push(ori[ori.length - 1] ^ (r === 'perp' ? 1 : 0)));
        const cpt = [0, 0];
        const droites = ori.map((o, k) => {
          const a = base + o * 90, i = cpt[o]++;
          const off = (i - 1) * 46;
          const u = [-Math.sin(a * Math.PI / 180), -Math.cos(a * Math.PI / 180)];
          return { x: 150 + u[0] * off, y: 110 + u[1] * off, a, nom: `(d${k + 1})`, col: COUL[k] };
        });
        const codes = rels.map((r, k) => (r === 'perp' ? [k, k + 1] : null)).filter(Boolean);
        figure.innerHTML = fig({ w: 300, h: 220, droites, codes, classe: 'ded-svg' }) + '<p class="ded-legende">Figure à main levée</p>';
        convoi.innerHTML = `<div class="ded-loco">🚂</div>`;
        // les déductions : (d1) et (d3), puis (d1) et (d4)…
        let connu = rels[0], etape = 0;
        poserWagon();

        function poserWagon() {
          const k = etape + 2;   // on cherche la relation entre (d1) et (d k+1)
          const r1 = connu, r2 = rels[k - 1], rep = r1 === r2 ? 'para' : 'perp', prop = quelle(r1, r2);
          let essai = 1, choixRel = null;
          const nb = n - 2;
          poste.innerHTML = '';
          const relBtns = ['perp', 'para'].map(r => h('button', { class: 'etiquette ded-rel', onclick: () => choisirRel(r, relBtns[r === 'perp' ? 0 : 1]) }, SYMB[r]));
          const propBtns = shuffle(PROPS).map(p => { const b = h('button', { class: 'ded-prop', disabled: true, onclick: () => choisirProp(p, b) }, p.txt); return b; });
          poste.append(
            h('p', { class: 'ded-question', html: `Wagon ${etape + 1} / ${nb} · On sait que <b>(d1) ${SYMB[r1]} (d${k})</b> et <b>(d${k}) ${SYMB[r2]} (d${k + 1})</b>.<br>Donc (d1) <span class="ded-trou">?</span> (d${k + 1})` }),
            h('div', { class: 'ded-rels' }, relBtns),
            h('p', { class: 'ded-sous' }, 'Puis choisis la propriété qui le justifie :'),
            h('div', { class: 'ded-props' }, propBtns));
          info.textContent = 'Choisis ⊥ ou //.';

          function choisirRel(r, b) {
            if (choixRel) return;
            if (r === rep) {
              choixRel = r; sound('pop'); b.classList.add('bonne');
              poste.querySelector('.ded-trou').textContent = SYMB[r];
              propBtns.forEach(p => { p.disabled = false; });
              info.textContent = 'Bien ! Quelle propriété du cours permet de l’affirmer ?';
            } else {
              sound('bad'); erreurs++; essai = 2; b.classList.add('mauvaise'); b.disabled = true;
              info.textContent = r1 === 'perp' && r2 === 'perp' ? 'Deux ⊥ de suite, c’est un demi-tour : on retrouve la même direction.' : 'Fais un schéma à main levée : un seul ⊥ dans la chaîne, c’est un quart de tour.';
            }
          }
          function choisirProp(p, b) {
            if (p.id === prop) {
              sound('good'); b.classList.add('bonne');
              const gain = essai === 1 ? 15 : 6;
              if (essai === 1) justesDuPremierCoup++;
              score += gain; hudS.textContent = `Score : ${score}`;
              convoi.insertAdjacentHTML('beforeend', `<div class="ded-wagon"><span>(d1) ${SYMB[rep]} (d${k + 1})</span></div>`);
              info.textContent = `Wagon accroché ! +${gain}`;
              propBtns.forEach(x => { x.disabled = true; });
              connu = rep; etape++;
              setTimeout(() => {
                if (etape < nb) poserWagon();
                else if (train < TRAINS) { info.textContent = 'Train complet, il part ! Voici le suivant.'; nouveauTrain(); }
                else fin();
              }, 900);
            } else {
              sound('bad'); erreurs++; essai = 2; b.classList.add('mauvaise'); b.disabled = true;
              info.textContent = `Pas cette propriété : on a « ${SYMB[r1]} » puis « ${SYMB[r2]} ». Relis bien le début de chaque propriété.`;
            }
          }
        }
      }

      function fin() {
        const best = MJ.Store.record(scoreId, score);
        endScreen({
          title: 'Tous les trains sont partis !',
          message: erreurs === 0 ? 'Aucune erreur : un vrai chef de gare !' : `<strong>${justesDuPremierCoup}</strong> wagons accrochés sans erreur, ${erreurs} erreur${erreurs > 1 ? 's' : ''}.`,
          score, best, stars: erreurs === 0 ? 3 : erreurs <= 3 ? 2 : 1, onReplay: start, backHref
        });
      }
      nouveauTrain();
    }

    start();
    return () => {};
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.deductions = mount;
})(window.MJ);
