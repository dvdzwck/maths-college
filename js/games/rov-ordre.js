/* Mini-jeu « Les instructions mélangées » (4e · Algorithmique, partie I : l'ordre des instructions compte).
   Tous les blocs du programme sont là, mais dans le désordre : l'élève les remet dans l'ordre pour que le rover
   s'arrête sur le cristal sans rouler dans un cratère. Tout ordre qui marche est accepté.
   Jeu de réflexion : 8 missions, sans limite de temps, deux essais par mission. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const PAS = 50, DE = [-150, 200, -100, 150];   // points du quadrillage
  const cle = (x, y) => `${x},${y}`;
  const dedans = (x, y) => x >= DE[0] && x <= DE[1] && y >= DE[2] && y <= DE[3];

  /* Le trajet d'un programme : toutes les cases traversées, et le premier incident (cratère ou bord) */
  function trajet(prog, dep, trous) {
    const E = MJ.Scr.executer(prog, dep), etats = [E.etats[0]], cases = [cle(dep.x, dep.y)];
    for (let i = 1; i < E.etats.length; i++) {
      const a = E.etats[i - 1], b = E.etats[i];
      if (b.rot) { etats.push(b); continue; }
      const n = Math.round(Math.hypot(b.x - a.x, b.y - a.y) / PAS);
      for (let k = 1; k <= n; k++) {
        const x = Math.round(a.x + (b.x - a.x) * k / n), y = Math.round(a.y + (b.y - a.y) * k / n);
        if (!dedans(x, y)) { etats.push({ ...b, x, y }); return { etats, cases, raison: 'Sillon sort de la carte.' }; }
        if (trous.has(cle(x, y))) { etats.push({ ...b, x, y }); return { etats, cases, raison: 'Sillon tombe dans un cratère.' }; }
        cases.push(cle(x, y));
      }
      etats.push(b);
    }
    const fin = etats[etats.length - 1];
    return { etats, cases, x: Math.round(fin.x), y: Math.round(fin.y) };
  }

  /* n : numéro de la mission. 1-2 : 3 blocs ; 3-5 : 4 ou 5 blocs ; 6-8 : une boucle toute faite parmi les blocs */
  function mission(n) {
    const { av, g, d, rp } = MJ.Dnb;
    for (let essai = 0; essai < 3000; essai++) {
      const t = () => pick([g, d])(90), L = () => pick([50, 100, 100, 150]);
      let prog;
      if (n <= 2) prog = [av(L()), t(), av(L())];
      else if (n <= 5) prog = n === 3 ? [t(), av(L()), t(), av(L())] : [av(L()), t(), av(L()), t(), av(L())];
      else { const s = pick([g, d]), boucle = rp(n === 6 ? 2 : 3, av(50), ...(n === 6 ? [s(90)] : [s(90), av(50), (s === g ? d : g)(90)])); prog = shuffle([boucle, t(), av(L())].concat(n === 8 ? [av(50)] : [])); }
      const dep = { x: rand(-3, 1) * PAS, y: rand(-2, 2) * PAS, d: 90 };
      const T0 = trajet(prog, dep, new Set());
      if (T0.raison || new Set(T0.cases).size < T0.cases.length) continue;
      const but = { x: T0.x, y: T0.y };
      if (Math.abs(but.x - dep.x) + Math.abs(but.y - dep.y) < 100) continue;
      const trous = new Set();
      for (let i = 0; trous.size < (n <= 2 ? 2 : 4) && i < 60; i++) { const c = cle(rand(-3, 4) * PAS, rand(-2, 3) * PAS); if (!T0.cases.includes(c)) trous.add(c); }
      /* au plus un quart des ordres possibles réussissent : l'ordre compte vraiment */
      let ok = 0; const N = 40;
      for (let i = 0; i < N; i++) { const R = trajet(shuffle(prog), dep, trous); if (!R.raison && R.x === but.x && R.y === but.y) ok++; }
      if (ok > N * (n <= 2 ? .5 : .25)) continue;
      return { prog, dep, but, trous };
    }
    return mission(1);
  }

  function mount(root, { scoreId, backHref }) {
    const S = MJ.Scr;
    let n = 0;
    const stop = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rj-stage rov-stage', titre: 'Les instructions mélangées', bouton: '🚀 Envoyer le programme', titreFin: 'Tous les cristaux sont là !', unite: ['mission réussie', 'missions réussies'],
      consigne: 'Touche les blocs dans l’ordre où Sillon doit les exécuter.',
      regles: ['La radio a mélangé le programme de Sillon ! Remets <strong>tous</strong> les blocs dans l’ordre pour qu’il s’arrête sur le <strong>cristal</strong>.', 'Il regarde vers la droite au départ. Un carreau mesure <strong>50 pas</strong>. Attention aux cratères ! Tu as deux essais par mission.'],
      tour(api) {
        MJ.Robot._stopAnims();
        const Q = mission(n++ % 8 + 1), banque = shuffle(Q.prog.map((b, i) => ({ b, i }))), prog = [];
        let essais = 0, occupe = false, fini = false;
        const vue = h('div', { class: 'rov-vue' });
        const dessiner = () => { vue.innerHTML = MJ.Mars.carte({ de: [DE[0] - 25, DE[1] + 25, DE[2] - 25, DE[3] + 25], pas: PAS, marge: 4, trous: [...Q.trous].map(c => c.split(',').map(Number)), cible: Q.but, lutin: Q.dep, depart: Q.dep, label: 'Carte de Mars : le rover, le cristal et les cratères' }); };
        const liste = h('div', { class: 'rov-pile' }), reste = h('div', { class: 'rov-pile rov-banque' });
        const bouton = b => h('button', { class: 'rov-bloc', type: 'button', html: S.script([b.b]) });
        function maj() {
          liste.replaceChildren(h('div', { html: S.script([{ op: 'drapeau' }]) }), ...prog.map((b, k) => { const el = bouton(b); el.setAttribute('aria-label', `Enlever le bloc ${k + 1}`); el.onclick = () => { if (occupe || fini) return; prog.splice(k, 1); sound('flip'); maj(); }; return el; }),
            prog.length ? '' : h('p', { class: 'rov-vide' }, 'Ton programme vient ici.'));
          const libres = banque.filter(b => !prog.includes(b));
          reste.replaceChildren(...libres.map(b => { const el = bouton(b); el.onclick = () => { if (occupe || fini) return; prog.push(b); sound('pop'); maj(); }; return el; }), libres.length ? '' : h('p', { class: 'rov-vide' }, 'Tous les blocs sont placés.'));
          go.disabled = occupe || fini || libres.length > 0;
        }
        const jouer = (blocs, fin) => { dessiner(); const R = trajet(blocs, Q.dep, Q.trous); MJ.Robot.animer(vue.querySelector('svg'), R.etats, { vitesse: 1.6, fin: () => !api.fini() && fin(R) }); };
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (occupe || fini || api.fini()) return;
          occupe = true; maj(); api.info.innerHTML = 'Sillon exécute ton programme…';
          jouer(prog.map(b => b.b), R => {
            occupe = false;
            if (!R.raison && R.x === Q.but.x && R.y === Q.but.y) { fini = true; api.bon('Le cristal est ramassé : chaque instruction est à sa place.'); finir(); return; }
            if (!essais++) { api.essai(`${R.raison || 'Sillon s’arrête au mauvais endroit.'} Touche un bloc du programme pour l’enlever.`); maj(); return; }
            fini = true; api.faux(`${R.raison || 'Sillon s’arrête au mauvais endroit.'} Voici un ordre qui marche.`);
            prog.splice(0, prog.length, ...Q.prog.map((b, i) => banque.find(x => x.i === i))); jouer(Q.prog, () => {}); finir();
          });
        } }, 'Lancer le programme');
        const finir = () => { maj(); go.remove(); bas.remove(); api.continuer(); };
        const bas = h('div', { class: 'rov-panneau' }, h('p', { class: 'rov-etiq' }, 'Blocs à placer'), reste);
        api.stage.replaceChildren(h('div', { class: 'rov-2col' }, vue, h('div', { class: 'rov-colonne' }, bas, h('div', { class: 'rov-panneau' }, h('p', { class: 'rov-etiq' }, 'Programme de Sillon'), liste))), go);
        dessiner(); maj();
      }
    });
    return () => { stop(); MJ.Robot._stopAnims(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rov-ordre'] = mount;
})(window.MJ);
