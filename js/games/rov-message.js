/* Mini-jeu « Le message compressé » (4e · Algorithmique, partie II : les boucles).
   La radio vers Mars est lente : il faut raccourcir le programme. L'élève repère le motif qui se répète, touche ses blocs,
   règle le nombre de répétitions, et le long programme devient une boucle.
   Toute compression exacte et la plus courte possible est acceptée. Série de 8 messages, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const code = b => JSON.stringify(b);

  function message(n) {
    const { av, g, d, aj, met, dire, stylo } = MJ.Dnb, L = () => pick([10, 20, 50, 80]), t = () => pick([g, d])(pick([45, 60, 90]));
    const paire = () => pick([() => [av(L()), t()], () => [t(), av(L())], () => [av(L()), aj('cristaux', pick([1, 2, 5]))]])();
    const trio = () => { const a = L(); return pick([() => [av(a), t(), aj('score', pick([1, 5]))], () => [av(50), g(90), av(20)], () => [av(20), { op: 'dire', n: 'Bip' }, t()]])(); };
    if (n === 1) return { avant: [], motif: [av(100), d(90)], n: 4, apres: [] };              // le carré de la leçon
    if (n === 2) return { avant: [], motif: paire(), n: rand(3, 5), apres: [] };
    if (n === 3) return { avant: [], motif: trio(), n: 3, apres: [] };
    if (n === 4) return { avant: [stylo], motif: paire(), n: rand(3, 5), apres: [] };
    if (n === 5) return { avant: [], motif: paire(), n: rand(3, 4), apres: [dire('Terminé')] };
    if (n === 6) return { avant: [met('score', 0)], motif: trio(), n: 3, apres: [] };
    if (n === 7) { const c = L(); return { avant: [], motif: [av(c), g(90), av(c), d(90)], n: 3, apres: [] }; }   // l'escalier
    return { avant: [stylo], motif: shuffle([paire(), trio()])[0], n: 3, apres: [dire('Terminé')] };
  }
  /* Les blocs i à i + l − 1 se répètent-ils k fois de suite ? Taille du programme compressé, ou null */
  const taille = (T, i, l, k) => { if (l < 1 || i + l * k > T.length) return null; for (let j = l; j < l * k; j++) if (T[i + j] !== T[i + j % l]) return null; return T.length - l * k + l + 1; };
  const meilleure = T => { let m = T.length; for (let i = 0; i < T.length; i++) for (let l = 1; l <= T.length; l++) for (let k = 2; i + l * k <= T.length; k++) { const s = taille(T, i, l, k); if (s != null && s < m) m = s; } return m; };

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rj-stage rov-stage', titre: 'Le message compressé', bouton: '📡 Ouvrir la radio', titreFin: 'Messages bien reçus !', unite: ['message compressé', 'messages compressés'],
      consigne: 'Touche les blocs du motif qui se répète, une seule fois le motif.',
      regles: ['La radio vers Mars est très lente : envoie des programmes <strong>courts</strong> !', 'Touche les blocs du <strong>motif qui se répète</strong> (une seule fois le motif), puis règle le nombre de répétitions. Le programme doit faire exactement la même chose. Tu as deux essais par message.'],
      tour(api) {
        const S = MJ.Scr, Q = message(n++ % 8 + 1);
        const long = [...Q.avant, ...Array.from({ length: Q.n }, () => Q.motif).flat(), ...Q.apres], T = long.map(code), best = meilleure(T);
        let deb = -1, fin = -1, rep = 2, essais = 0, fini = false;
        const lignes = long.map((b, i) => h('button', { class: 'rov-ligne', type: 'button', 'aria-label': `Bloc ${i + 1}`, html: S.script([b]), onclick: () => {
          if (fini) return;
          /* premier appui : début du motif ; ensuite, le motif s'étend ou se raccourcit jusqu'au bloc touché */
          if (deb < 0) deb = fin = i; else if (i === deb && fin === deb) deb = fin = -1; else if (i < deb) deb = i; else if (i === fin) fin = i - 1; else fin = i;
          sound('pop'); maj();
        } }));
        const apercu = h('div', { class: 'ar-defile' }), compteur = h('p', { class: 'rov-etiq' }), nb = h('strong', { class: 'rov-nb' });
        const compresse = () => {
          const l = fin - deb + 1, reste = long.slice(Math.min(long.length, deb + l * rep));
          return [...long.slice(0, deb), { op: 'repeter', n: rep, corps: long.slice(deb, fin + 1) }, ...reste];
        };
        function maj() {
          lignes.forEach((el, i) => el.classList.toggle('rov-pris', deb >= 0 && i >= deb && i <= fin));
          nb.textContent = `× ${rep}`;
          moins.disabled = fini || rep <= 2; plus.disabled = fini || rep >= 9; go.disabled = fini || deb < 0;
          apercu.innerHTML = deb < 0 ? '<p class="rov-vide">Touche le premier bloc du motif, puis le dernier.</p>' : S.script(compresse());
          compteur.textContent = deb < 0 ? 'Message compressé' : `Message compressé : ${long.length} blocs → ${compresse().reduce((s, b) => s + 1 + (b.corps ? b.corps.length : 0), 0)} blocs`;
        }
        const moins = h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': 'Une répétition de moins', onclick: () => { rep--; sound('flip'); maj(); } }, '−');
        const plus = h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': 'Une répétition de plus', onclick: () => { rep++; sound('flip'); maj(); } }, '+');
        const pourquoi = `Le motif de ${Q.motif.length} blocs se répète ${Q.n} fois : ${long.length} blocs deviennent ${best} blocs.`;
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini() || deb < 0) return;
          const l = fin - deb + 1, s = taille(T, deb, l, rep), ok = s === best;
          if (!ok && !essais++) {
            const repetable = taille(T, deb, l, 2) != null;
            api.essai(s != null ? 'Le programme est juste, mais on peut encore le raccourcir : reste-t-il des répétitions ?' : repetable ? `Le motif est bien choisi, mais il ne se répète pas ${rep} fois.` : 'Ces blocs ne se répètent pas à l’identique. Cherche où le motif recommence.');
            return;
          }
          fini = true;
          if (ok) api.bon(pourquoi); else { deb = Q.avant.length; fin = deb + Q.motif.length - 1; rep = Q.n; api.faux(pourquoi); }
          maj(); lignes.forEach(b => { b.disabled = true; }); go.remove(); zone.classList.add('rov-envoye'); api.continuer();
        } }, 'Envoyer vers Mars');
        const zone = h('div', { class: 'rov-panneau' }, compteur, h('div', { class: 'rj-boutons rov-reglage' }, h('span', {}, 'Répéter'), moins, nb, plus), apercu, h('div', { class: 'rov-onde' }, h('img', { src: art.img.antenne, alt: '' }), h('i'), h('i'), h('i'), h('img', { src: art.img.sillon, alt: '' })));
        api.stage.replaceChildren(h('div', { class: 'rov-2col rov-mess' }, h('div', { class: 'rov-panneau' }, h('p', { class: 'rov-etiq' }, `Message long : ${long.length} blocs`), h('div', { class: 'rov-long' }, ...lignes)), zone), go);
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rov-message'] = mount;
})(window.MJ);
