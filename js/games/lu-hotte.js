/* Mini-jeu « La hotte du hasard » (3e · sujets DNB Scratch, partie IV).
   Le programme fabrique 1 000 jouets au hasard. Règle les cases jaunes de la condition pour obtenir environ le nombre demandé,
   puis regarde la simulation. Toutes les conditions qui donnent la bonne probabilité sont acceptées.
   Jeu de réflexion : 8 commandes, sans limite de temps, deux essais par commande. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond, D = MJ.Dnb, fr = S.fr;
  const { v, inf, sup, eg, et } = K, N0 = 1000;
  const n = v('n');
  const signe = f => ({ html: f === inf ? '&lt;' : f === sup ? '&gt;' : '=', val: f });
  const nombres = l => [...new Set(l)].sort((a, b) => a - b).map(x => ({ html: String(x), val: x }));
  /* { N: valeur ou case, c(vals) -> condition, bornes(vals) -> N, options, sol, k, total } */
  const TYPES = {
    seuil() { // signe et nombre à choisir
      const N = pick([10, 10, 20]), k = N === 10 ? rand(2, 8) : pick([4, 5, 8, 10, 12, 15]), f = pick([inf, sup]);
      return { N, options: [shuffle([inf, sup, eg]).map(signe), nombres([k, k + 1, N - k, N - k + 1].filter(x => x >= 1 && x <= N))], c: ([s, b]) => s(n, b), sol: f === inf ? [inf, k + 1] : [sup, N - k], k };
    },
    de() { // « n = 1 » : nombre de valeurs possibles à choisir
      const N = pick([2, 4, 5, 10, 20]), k = N > 4 ? pick([1, 2]) : 1;
      return { options: [nombres([N, ...shuffle([2, 4, 5, 10, 20].filter(x => x !== N)).slice(0, 3)])], borne: ([x]) => x, c: () => (k === 1 ? eg(n, 1) : inf(n, 3)), sol: [N], k, N };
    },
    modulo() { // multiples
      const m = pick([2, 3, 4, 5]), N = m === 3 ? 30 : 20;
      return { N, options: [nombres([2, N === 30 ? 3 : 4, 5, 10])], c: ([x]) => eg({ mod: [n, x] }, 0), sol: [m], k: N / m };
    },
    entre() { // deux conditions avec « et »
      const a = rand(1, 5), k = rand(2, 4), b = a + k + 1;
      return { N: 10, options: [nombres([a, a + 1, Math.max(0, a - 1)]), nombres([b, b + 1, b - 1])], c: ([x, y]) => et(sup(n, x), inf(n, y)), sol: [a, b], k };
    }
  };
  const ORDRE = ['de', 'seuil', 'seuil', 'modulo', 'entre', 'seuil', 'de', 'entre'];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    const stop = MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'lu-stage', titre: 'La hotte du hasard', bouton: '🎲 Lancer la machine', unite: ['commande réussie', 'commandes réussies'], titreFin: 'La hotte est pleine !',
      consigne: 'Touche les cases jaunes pour régler la machine à jouets.',
      regles: ['La machine fabrique 1 000 jouets. À chaque tour, elle tire un nombre au hasard, et la condition décide du jouet.', 'Règle les cases jaunes pour obtenir <strong>environ</strong> le nombre demandé. Tu as deux essais par commande.'],
      tour(api) {
        const nom = ORDRE[num % 8], E = TYPES[nom](), J = art.jouets[num++ % art.jouets.length], cj = MJ.Arcade.caseJaune;
        const but = E.k / E.N, env = Math.round(but * N0), pl = J.des;
        /* le programme, avec les cases jaunes à la place des valeurs */
        const cond = nom === 'seuil' ? `${S.ovale(n)} ${cj(0)} ${cj(1)}` : nom === 'de' ? E.c() : nom === 'modulo' ? eg({ mod: [n, cj(0)] }, 0) : et(sup(n, cj(0)), inf(n, cj(1)));
        const prog = h('div', { class: 'lu-carte lu-machine' }, h('div', { class: 'ar-defile', html: S.script([{ op: 'drapeau' }, D.met('compteur', 0), D.rp(N0, D.met('n', { hasard: [1, nom === 'de' ? cj(0) : E.N] }), { op: 'si', c: cond, corps: [{ op: 'bloc', nom: `fabriquer ${J.un}` }, D.aj('compteur', 1)] }), D.dire(v('compteur'))]) }));
        const jauge = h('div', { class: 'lu-carte lu-centre' }), retour = h('p', { class: 'lu-dit', 'aria-live': 'polite' });
        const barre = (k, i) => { const x = i ? k / i : 0; jauge.querySelector('.lu-plein').style.height = `${x * 100}%`; jauge.querySelector('.lu-nb').textContent = `${fr(k)} sur ${fr(i)}`; };
        jauge.innerHTML = `<div class="lu-hotte"><div class="lu-tube"><span class="lu-plein"></span><span class="lu-but" style="bottom:${but * 100}%"><small>${fr(env)}</small></span></div><img src="${J.img}" alt=""><img class="lu-petit" src="${art.img.de}" alt=""></div><strong class="lu-nb">0 sur 0</strong>`;
        const favorables = vals => { const N = E.borne ? E.borne(vals) : E.N; let k = 0; for (let i = 1; i <= N; i++) if (S.evaluer(E.c(vals), { n: i })) k++; return [k, N]; };
        let essais = 0, occupe = false;
        const T = MJ.Arcade.trous(prog, E.options, plein => { bouton.disabled = !plein || occupe; });
        const bouton = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => {
          if (occupe || api.fini()) return;
          const vals = T.vals(), [k, N] = favorables(vals), ok = Math.abs(k / N - but) < 1e-9;
          occupe = true; T.bloquer(); bouton.disabled = true; api.info.innerHTML = 'La machine fabrique 1 000 jouets…';
          let faits = 0, bons = 0;
          MJ.Arcade.animer(1700, t => { const cible = Math.round(t * N0); while (faits < cible) { if (S.evaluer(E.c(vals), { n: rand(1, N) })) bons++; faits++; } barre(bons, faits); }, () => {
            if (api.fini()) return;
            const p = `${k} cas favorable${k > 1 ? 's' : ''} sur ${N}`;
            retour.innerHTML = `Fréquence observée : ${fr(bons / N0)}`;
            if (ok) { api.bon(`${p} : 1 000 × ${k}/${N} ${E.k * N0 % E.N === 0 ? '=' : '≈'} ${fr(env)}. La machine en a fait ${fr(bons)} : c’est le hasard !`); fin(); }
            else if (!essais++) { api.essai(`Ta condition donne ${p}, donc environ ${fr(Math.round(N0 * k / N))} ${pl}. Il en faut environ ${fr(env)}.`); occupe = false; T.bloquer(false); bouton.disabled = false; }
            else { const [k2, N2] = favorables(E.sol); api.faux(`Il fallait ${k2} cas favorable${k2 > 1 ? 's' : ''} sur ${N2} : 1 000 × ${k2}/${N2} ${E.k * N0 % E.N === 0 ? '=' : '≈'} ${fr(env)}.`); T.montrer(E.sol); fin(); }
          });
        } }, 'Fabriquer 1 000 jouets');
        const fin = () => { bouton.remove(); api.continuer(); };
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'lu-titre' }, h('img', { src: art.img.coeur, alt: '' }), h('span', { html: `Commande : environ <strong>${fr(env)} ${pl}</strong> sur 1 000 tirages.` })), h('div', { class: 'lu-2col lu-large' }, prog, jauge), retour, bouton);
      }
    });
    return stop;
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lu-hotte'] = mount;
})(window.MJ);
