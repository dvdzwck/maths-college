/* Mini-jeu « Le robot en panne » (3e · Scratch, parties II et III).
   Le robot devait tracer le modèle, mais un seul bloc de son programme est faux : on compare les deux tracés et on touche ce bloc.
   Série de 8 pannes, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const av = n => ({ op: 'avancer', n }), dr = a => ({ op: 'droite', a }), ga = a => ({ op: 'gauche', a });
  const copie = x => JSON.parse(JSON.stringify(x));

  /* Un programme juste, et le même avec un bloc faux. faux(blocs) modifie un bloc et le renvoie. */
  const PANNES = {
    fois() { const [n, a] = pick([[4, 90], [6, 60], [3, 120]]), m = n === 3 ? 2 : pick([n - 1, n - 2]); return { bon: [{ op: 'repeter', n, corps: [av(n === 6 ? 40 : 60), dr(a)] }], faux: b => { b[0].n = m; return b[0]; }, why: `Le modèle a ${n} côtés : il faut répéter ${n} fois.` }; },
    angle() { const [n, a, f] = pick([[4, 90, 60], [4, 90, 120], [3, 120, 60], [6, 60, 90]]); return { bon: [{ op: 'repeter', n, corps: [av(n === 6 ? 40 : 60), dr(a)] }], faux: b => { b[0].corps[1].a = f; return b[0].corps[1]; }, why: `Le robot doit tourner de 360 ÷ ${n} = ${a}°.` }; },
    cote() { const [n, a] = pick([[4, 90], [3, 120]]), [L, f] = pick([[80, 40], [40, 80], [60, 20]]); return { bon: [{ op: 'repeter', n, corps: [av(L), dr(a)] }], faux: b => { b[0].corps[0].n = f; return b[0].corps[0]; }, why: `Chaque côté du modèle mesure ${L} pas, pas ${f}.` }; },
    virage() { const T = pick([[dr, ga], [ga, dr]]), L = shuffle([40, 60, 80]); return { bon: [av(L[0]), T[0](90), av(L[1]), T[1](90), av(L[2])], faux: b => { const i = pick([1, 3]); b[i] = { op: b[i].op === 'droite' ? 'gauche' : 'droite', a: 90 }; return b[i]; }, why: 'À ce virage, le robot doit tourner de l’autre côté.' }; },
    longueur() { const t = pick([dr, ga]), L = [80, 40, 60], i = pick([0, 2, 4]); return { bon: [av(L[0]), t(90), av(L[1]), t(90), av(L[2])], faux: b => { b[i].n = 20; return b[i]; }, why: `Ce trait doit mesurer ${L[i / 2]} pas, pas 20.` }; }
  };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Le robot en panne', bouton: '🔧 Ouvrir l’atelier', titreFin: 'Tous les robots sont réparés !', unite: ['panne trouvée', 'pannes trouvées'],
      consigne: 'Touche le bloc à réparer.',
      regles: ['Le robot devait tracer le <strong>modèle</strong>, mais son dessin est raté : <strong>un seul bloc</strong> de son programme est faux.', 'Compare les deux dessins, puis touche le bloc à réparer.'],
      tour(api) {
        const S = MJ.Scr;
        if (!sac.length) sac = [...shuffle(['longueur', 'virage', 'cote']), ...shuffle(['fois', 'angle', 'virage', 'fois', 'angle'])].reverse();
        const P = PANNES[sac.pop()](), blocs = copie(P.bon), coupable = P.faux(blocs);
        const E = S.executer(P.bon), R = S.executer(blocs), pas = 20, de = MJ.Dnb.cadre([E.traits, R.traits], pas);
        const scene = (X, cl) => S.scene({ de, pas, axes: false, traits: X.traits, lutin: { x: 0, y: 0, d: 90 }, taille: Math.max(de[1] - de[0], de[3] - de[2]) / 330, classe: cl, label: cl === 'ro-modele' ? 'Le modèle à tracer' : 'Le dessin du robot' });
        const plats = [];                                    // les blocs dans l'ordre de l'affichage
        (function plat(L) { L.forEach(b => { plats.push(b); if (b.corps) plat(b.corps); }); })(blocs);
        const zone = h('div', { class: 'rj-script', html: S.script([{ op: 'drapeau' }, { op: 'stylo' }, ...blocs]) });
        const els = [...zone.querySelectorAll('.sb')].slice(2);
        const i0 = plats.indexOf(coupable);
        let essais = 0, fini = false;
        const legende = h('p', { class: 'rj-legende' }, `Un carreau = ${pas} pas. Le robot est dessiné à son point de départ.`);
        const vues = h('div', { class: 'rj-vues' },
          h('figure', {}, h('figcaption', {}, 'Le modèle'), h('div', { html: scene(E, 'ro-modele') })),
          h('figure', {}, h('figcaption', {}, 'Le dessin du robot'), h('div', { html: scene(R, 'ro-rate') })));
        els.forEach((el, i) => {
          el.classList.add('rj-bloc'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0');
          const agir = () => {
            if (fini || api.fini() || el.classList.contains('rj-barre')) return;
            const ok = i === i0;
            if (!ok) el.classList.add('rj-barre');
            if (!ok && !essais++) return api.essai('Ce bloc est juste. Suis le dessin trait par trait, depuis le point de départ.');
            fini = true; els[i0].classList.add('rj-trouve');
            ok ? api.bon(P.why) : api.faux(P.why);
            const juste = []; (function plat(L) { L.forEach(b => { juste.push(b); if (b.corps) plat(b.corps); }); })(P.bon);
            legende.innerHTML = `Le bloc réparé : ${S.script([{ ...juste[i0], corps: juste[i0].corps && [] }])}`;
            api.continuer();
          };
          el.addEventListener('click', agir);
          el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); agir(); } });
        });
        api.stage.replaceChildren(
          h('div', { class: 'rj-question', html: 'Quel bloc faut-il réparer ?' }),
          h('div', { class: 'rj-ligne' }, zone, vues),
          legende);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ro-panne'] = mount;
})(window.MJ);
