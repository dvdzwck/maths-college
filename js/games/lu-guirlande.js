/* Mini-jeu « La guirlande programmée » (3e · sujets DNB Scratch, partie II).
   Règle les cases jaunes du programme (touche pour changer la valeur) pour que le tracé du lutin suive exactement le modèle en pointillés.
   Jeu de réflexion : 8 guirlandes, sans limite de temps, deux essais par guirlande. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const S = MJ.Scr, D = MJ.Dnb, fr = S.fr;
  const { av, g, d, met, aj, rp, app, DEF } = D, v = MJ.Cond.v;

  /* { nom, blocs(a, b, c), sol: [a, b, c], options: [[…], …], pas du quadrillage, defs, why } */
  const POLY = [[3, 'triangle équilatéral'], [4, 'carré'], [5, 'pentagone régulier'], [6, 'hexagone régulier'], [8, 'octogone régulier']];
  const longueurs = L => [...new Set([L, L - 20, L + 20, L + 40].filter(x => x > 0))];
  const G = {
    poly() { const [n, nom] = pick(POLY), L = pick(n > 5 ? [40, 60] : [60, 80, 100]), a = 360 / n; return { nom, blocs: (x, y, z) => [rp(x, av(y), g(z))], sol: [n, L, a], options: [[n, n - 1, n + 1, n + 2], longueurs(L), [a, 180 - a, ...[60, 90, 120, 45]]], pas: 20, why: `${n} côtés de ${L} pas, et 360 ÷ ${n} = ${a}°.` }; },
    escalier() { const n = rand(3, 5), l = pick([20, 40]), m = pick([20, 40].filter(x => x !== l).concat(20)); return { nom: 'escalier', blocs: (x, y, z) => [rp(x, av(y), g(90), av(z), d(90))], sol: [n, l, m], options: [[n, n - 1, n + 1], [20, 40, 60], [20, 40, 60]], pas: 20, why: `${n} marches de ${l} pas de large et ${m} pas de haut.` }; },
    creneaux() { const n = rand(2, 4), l = pick([20, 40]), e = pick([20, 40, 60]), m = pick([20, 40]); return { nom: 'créneaux', blocs: (x, y, z) => [rp(x, av(y), g(90), av(m), d(90), av(z), d(90), av(m), g(90))], sol: [n, l, e], options: [[n, n + 1, 2 * n], [20, 40, 60], [20, 40, 60]], pas: 20, why: `Le motif se répète ${n} fois : ${l} pas en bas, puis ${e} pas en haut.` }; },
    frise() { const n = rand(3, 5), c = pick([40, 60]), e = pick([20, 40]), p = c + e; return { nom: 'frise de triangles', defs: [DEF.triangle], blocs: (x, y, z) => [rp(x, app('triangle', y), av(z))], sol: [n, c, p], options: [[n, n - 1, n + 1], [20, 40, 60, 80], [...new Set([e, c, p, p + 20])]], pas: 20, why: `${n} triangles de côté ${c}. Du départ d’un triangle au départ du suivant : ${c} + ${e} = ${p} pas.` }; },
    carres() { const n = rand(3, 4), t = pick([20, 40]), p = 20; return { nom: 'frise de carrés qui grandissent', defs: [DEF.carre], blocs: (x, y, z) => [met('L', y), rp(x, app('carré', v('L')), av(v('L')), aj('L', z))], sol: [n, t, p], options: [[n, n - 1, n + 1], [0, 20, 40, 60], [10, 20, 40]], pas: 20, why: `${n} carrés. Le premier mesure ${t} pas, et chaque carré mesure ${p} pas de plus que le précédent.` }; },
    spirale() { const n = pick([6, 7, 8]), t = 20, p = 20; return { nom: 'spirale', blocs: (x, y, z) => [met('L', y), rp(x, av(v('L')), g(90), aj('L', z))], sol: [n, t, p], options: [[n, n - 2, n - 1, n + 1], [0, 20, 40], [10, 20, 40]], pas: 20, why: `Compte les traits : il y en a ${n}. Le premier mesure ${t} pas, le deuxième ${t + p}, le troisième ${t + 2 * p}…` }; },
    etoile() { const L = pick([100, 120, 140]); return { nom: 'étoile à cinq branches', blocs: (x, y, z) => [rp(x, av(y), g(z))], sol: [5, L, 144], options: [[3, 4, 5, 6], longueurs(L), [72, 108, 120, 144]], pas: 20, why: `5 traits de ${L} pas. Une étoile fait deux tours complets : 720 ÷ 5 = 144°.` }; },
    flocon() { const n = pick([4, 6, 8]), c = pick([40, 60]), a = 360 / n; return { nom: 'flocon de carrés', defs: [DEF.carre], blocs: (x, y, z) => [rp(x, app('carré', y), g(z))], sol: [n, c, a], options: [[4, 6, 8], [20, 40, 60], [45, 60, 90, 120]], pas: 20, why: `${n} carrés de côté ${c} répartis sur un tour : 360 ÷ ${n} = ${a}°.` }; }
  };
  const ORDRE = ['poly', 'escalier', 'poly', 'creneaux', 'frise', 'carres', 'spirale'];

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    const stop = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'lu-stage', titre: 'La guirlande programmée', bouton: '✨ Allumer la guirlande', unite: ['guirlande réussie', 'guirlandes réussies'], titreFin: 'L’atelier brille !',
      consigne: 'Touche les cases jaunes pour changer leur valeur.',
      regles: ['Le lutin doit poser sa guirlande <strong>exactement sur le modèle en pointillés</strong>. Il part du point rouge et regarde vers la droite.', 'Règle les cases jaunes du programme, puis lance-le. Tu as deux essais par guirlande.'],
      tour(api) {
        MJ.Robot._stopAnims();
        const k = n++ % 8, E = G[k < 7 ? ORDRE[k] : pick(['etoile', 'flocon'])]();
        const defs = E.defs || [], modele = S.executer([...defs, ...E.blocs(...E.sol)]).traits;
        const [x0, x1, y0, y1] = D.cadre([modele], E.pas), de = [x0 - E.pas, x1 + E.pas, y0 - E.pas, y1 + E.pas];
        const dessin = h('div', { class: 'lu-toile' });
        const vue = () => { dessin.innerHTML = S.scene({ de, pas: E.pas, axes: false, traits: modele, classeTrait: 'lu-modele', depart: { x: 0, y: 0 }, lutin: { x: 0, y: 0, d: 90 }, dessinLutin: D.LUTIN, taille: Math.max(de[1] - de[0], (de[3] - de[2]) * 1.3) / 480, label: `Modèle à suivre : ${E.nom}` }); };
        const cj = MJ.Arcade.caseJaune;
        const prog = h('div', { class: 'lu-carte lu-prog' }, defs.length ? h('div', { class: 'ar-defile lu-def', html: S.script(defs) }) : null, h('div', { class: 'ar-defile', html: S.script([{ op: 'drapeau' }, { op: 'stylo' }, ...E.blocs(cj(0), cj(1), cj(2))].filter(b => !(defs.length && b.op === 'stylo'))) }));
        let essais = 0, occupe = false;
        const bouton = h('button', { class: 'btn', type: 'button', disabled: true, onclick: lancer }, 'Lancer le programme');
        const opts = E.options.map((o, i) => { let l = shuffle([...new Set(o)].slice(0, 4)); if (!l.includes(E.sol[i])) l[0] = E.sol[i]; return l.sort((a, b) => a - b).map(x => ({ html: fr(x), val: x })); });
        const T = MJ.Arcade.trous(prog, opts, plein => { bouton.disabled = !plein; });
        const jouer = (vals, vitesse, fin) => { vue(); MJ.Robot.animer(dessin.querySelector('svg'), S.executer([...defs, ...E.blocs(...vals)]).etats, { vitesse, fin }); };
        function lancer() {
          if (occupe || api.fini()) return;
          const vals = T.vals(), R = S.executer([...defs, ...E.blocs(...vals)]), ok = D.memeTrace(modele, R.traits);
          occupe = true; T.bloquer(); bouton.disabled = true; api.info.innerHTML = 'Le lutin suit ton programme…';
          jouer(vals, Math.max(3, R.etats.length / 5), () => {
            if (api.fini()) return;
            if (ok) { dessin.classList.add('lu-brille'); api.bon(E.why); terminer(); return; }
            if (!essais++) { const f = vals.filter((x, i) => x !== E.sol[i]).length; api.essai(`La guirlande ne suit pas le modèle : ${f} case${f > 1 ? 's' : ''} à changer. Un carreau mesure ${E.pas} pas.`); occupe = false; T.bloquer(false); bouton.disabled = false; return; }
            api.faux(E.why); T.montrer(E.sol); jouer(E.sol, 6, () => {}); terminer();
          });
        }
        const terminer = () => { bouton.remove(); api.continuer(); };
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'lu-titre' }, h('img', { src: art.img.chaussette, alt: '' }), h('span', {}, `Modèle : ${E.nom}. Un carreau mesure ${E.pas} pas.`)), h('div', { class: 'lu-2col' }, prog, dessin), bouton);
        vue();
      }
    });
    return () => { stop(); MJ.Robot._stopAnims(); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lu-guirlande'] = mount;
})(window.MJ);
