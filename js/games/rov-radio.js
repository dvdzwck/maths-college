/* Mini-jeu « La télécommande martienne » (4e · Algorithmique, partie I : les événements).
   Quatre programmes, chacun déclenché par une touche, déplacent le rover : ajouter 50, 100, −50… à x ou à y.
   Un cristal apparaît : appuie sur la touche qui y conduit Sillon en une seule fois. Les touches changent tous les 5 cristaux.
   Jeu de réflexes : 60 s, 3 vies. Au clavier : les vraies touches A, B, C et D. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const TOUCHES = ['a', 'b', 'c', 'd'], LIM = 100;
  const mvt = (axe, n) => ({ axe, n });
  /* Des jeux de touches de plus en plus piégeux : directions, puis longueurs différentes sur le même axe */
  const JEUX = [
    () => [mvt('x', 50), mvt('x', -50), mvt('y', 50), mvt('y', -50)],
    () => { const a = pick(['x', 'y']), b = a === 'x' ? 'y' : 'x'; return [mvt(a, 50), mvt(a, 100), mvt(b, 50), mvt(b, -50)]; },
    () => [mvt('x', 100), mvt('x', -100), mvt('x', pick([50, -50])), mvt('y', pick([50, -50]))],
    () => [mvt('x', 100), mvt('y', 100), mvt('x', -50), mvt('y', -50)]
  ];

  function mount(root, { art, scoreId, backHref }) {
    let k = 0, cmds = [], pos = { x: 0, y: 0 }, avant = null, presser = null;
    const clavier = e => { const i = TOUCHES.indexOf(e.key.toLowerCase()); if (presser && i >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) presser(i); };
    document.addEventListener('keydown', clavier);
    const dedans = p => Math.abs(p.x) <= LIM && Math.abs(p.y) <= LIM;
    const vers = (p, c) => ({ x: p.x + (c.axe === 'x' ? c.n : 0), y: p.y + (c.axe === 'y' ? c.n : 0) });
    const stop = MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'rj-stage rov-stage', titre: 'La télécommande martienne', bouton: '📡 Allumer la radio', unite: ['cristal ramassé', 'cristaux ramassés'], seuils: [9, 16], titreTemps: 'La nuit tombe sur Mars !',
      consigne: 'Quelle touche amène Sillon sur le cristal ?',
      regles: ['Chaque touche déclenche un petit programme. Appuie sur celle qui amène Sillon <strong>exactement</strong> sur le cristal.', 'Un carreau mesure <strong>50</strong>. L’abscisse <i class="ro-var">x</i> augmente vers la droite, l’ordonnée <i class="ro-var">y</i> augmente vers le haut. Les programmes changent tous les 5 cristaux !'],
      tour(api) {
        MJ.Robot._stopAnims();
        const neuf = k % 5 === 0;
        if (neuf) { cmds = shuffle(JEUX[Math.min(Math.floor(k / 5), 3)]()); avant = null; }
        k++;
        let poss = cmds.map((c, i) => i).filter(i => dedans(vers(pos, cmds[i])));
        if (!poss.length) { pos = { x: 0, y: 0 }; poss = [0, 1, 2, 3]; }
        const autres = poss.filter(i => i !== avant), bon = pick(autres.length ? autres : poss), but = vers(pos, cmds[bon]);
        avant = bon;
        let fait = false;
        const vue = h('div', { class: 'rov-vue rov-petite', html: MJ.Mars.carte({ de: [-125, 125, -125, 125], pas: 50, marge: 4, axes: true, gradX: [-100, 100], gradY: [-100, 100], lutin: { ...pos, d: 90 }, cible: but, label: `Le rover est en ${MJ.Scr.pttxt(pos.x, pos.y)}, le cristal en ${MJ.Scr.pttxt(but.x, but.y)}` }) });
        const cartes = cmds.map((c, i) => h('button', { class: 'rov-touche', type: 'button', 'aria-label': `Touche ${TOUCHES[i].toUpperCase()} : ajouter ${MJ.Scr.fr(c.n)} à ${c.axe}`, onclick: () => jouer(i),
          html: MJ.Scr.script(MJ.Mars.touche(TOUCHES[i].toUpperCase(), { op: c.axe === 'x' ? 'ajx' : 'ajy', n: c.n })) }));
        function jouer(i) {
          if (fait || api.fini()) return;
          fait = true; presser = null;
          cartes.forEach((b, j) => { b.disabled = true; if (j === bon) b.classList.add('rov-ok'); else if (j === i) b.classList.add('rov-ko'); });
          const fin = vers(pos, cmds[i]);
          MJ.Robot.animer(vue.querySelector('svg'), [{ ...pos, d: 90 }, { ...fin, d: 90 }], { vitesse: 3 });
          if (i === bon) { api.bon(''); pos = but; api.suivant(560); }
          else { const c = cmds[bon]; api.faux(`Le cristal est ${Math.abs(c.n) === 50 ? 'à 1 carreau' : 'à 2 carreaux'} ${c.axe === 'x' ? (c.n > 0 ? 'vers la droite' : 'vers la gauche') : c.n > 0 ? 'vers le haut' : 'vers le bas'} : ajouter ${MJ.Scr.fr(c.n)} à ${c.axe === 'x' ? MJ.Scr.xi : MJ.Scr.yi}.`); api.suivant(2600); }
        }
        presser = jouer;
        api.stage.replaceChildren(h('p', { class: `rov-bandeau${neuf && k > 1 ? ' rov-neuf' : ''}` }, h('img', { src: art.img.antenne, alt: '' }), neuf && k > 1 ? 'Nouveaux programmes !' : 'Programmes des touches'), h('div', { class: 'rov-2col rov-telec' }, vue, h('div', { class: 'rov-touches' }, ...cartes)));
        if (neuf && k > 1) sound('flip');
      }
    });
    return () => { stop(); MJ.Robot._stopAnims(); document.removeEventListener('keydown', clavier); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rov-radio'] = mount;
})(window.MJ);
