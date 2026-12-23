/* Mini-jeu « Le rouleau de scotch » (6e · chapitre 20, partie I) : faces, arêtes et sommets d'un pavé droit.
   L'élève colle du scotch sur les arêtes demandées, ou des gommettes sur les sommets demandés, directement sur le carton en perspective.
   Les lettres et les proportions changent à chaque carton. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const NOMS = ['ABCDEFGH', 'IJKLMNOP', 'MNPQRSTU', 'EFGHIJKL'], FORMES = [[4, 3, 2.3], [3, 3.4, 2.6], [4.4, 2.6, 2], [2.6, 2.8, 3.1]];

  function mount(root, { art, scoreId, backHref }) {
    const { boite, FACES, OPPOSEE, ARETES, TOUTES, CACHEES, cle, nomFace, nomArete } = MJ.Dem;
    const face = f => f.map((a, i) => cle([a, f[(i + 1) % 4]]));
    /* Chaque commande : genre d'éléments à toucher, texte, bonne réponse, explication ; face : face colorée en bleu */
    const GENS = [
      S => { const g = shuffle(ARETES[pick(['L', 'l', 'h'])]); return { genre: 'aretes', t: `Scotche les <strong>3 autres arêtes</strong> de même longueur que <strong>${nomArete(g[0], S)}</strong>.`, bon: g.slice(1).map(cle), why: `${g.map(a => nomArete(a, S)).join(', ')} sont parallèles et de même longueur.` }; },
      S => ({ genre: 'aretes', t: 'Scotche les <strong>3 arêtes cachées</strong>.', bon: CACHEES.map(cle), why: 'Les arêtes cachées sont tracées en pointillés.' }),
      S => { const f = pick(Object.keys(FACES)); return { genre: 'aretes', t: `Scotche les <strong>4 arêtes</strong> de la face <strong>${nomFace(f, S)}</strong>.`, bon: face(FACES[f]), why: 'On suit les lettres dans l’ordre, en faisant le tour de la face.' }; },
      S => { const i = pick([0, 1, 2, 4, 5, 6, 7]), l = TOUTES.filter(a => a.includes(i)); return { genre: 'aretes', t: `Scotche les <strong>3 arêtes</strong> qui partent du sommet <strong>${S[i]}</strong>.`, bon: l.map(cle), why: `De chaque sommet partent 3 arêtes : ici ${l.map(a => nomArete(a, S)).join(', ')}.` }; },
      S => { const f = pick(Object.keys(FACES)); return { genre: 'sommets', face: f, t: `Colle une gommette sur les <strong>4 sommets</strong> de la face <strong>opposée</strong> à ${nomFace(f, S)} (en bleu).`, bon: FACES[OPPOSEE[f]].map(String), why: `La face opposée à ${nomFace(f, S)} est ${nomFace(OPPOSEE[f], S)}. Elles n’ont aucun sommet en commun.` }; },
      S => ({ genre: 'sommets', t: 'Colle une gommette sur le <strong>sommet caché</strong>.', bon: ['3'], why: `Les trois arêtes en pointillés se rejoignent en ${S[3]}.` }),
      S => { const f = pick(['dessus', 'dessous', 'droite', 'gauche']), n = { dessus: 'du dessus', dessous: 'du dessous', droite: 'de droite', gauche: 'de gauche' }[f]; return { genre: 'sommets', t: `Colle une gommette sur les <strong>4 sommets</strong> de la face <strong>${n}</strong>.`, bon: FACES[f].map(String), why: `C’est la face ${nomFace(f, S)}.` }; },
      S => { const g = shuffle(ARETES[pick(['L', 'l', 'h'])]); return { genre: 'aretes', t: `Scotche les <strong>3 autres arêtes parallèles</strong> à <strong>${nomArete(g[0], S)}</strong>.`, bon: g.slice(1).map(cle), why: `En perspective cavalière, les arêtes parallèles restent parallèles : ${g.map(a => nomArete(a, S)).join(', ')}.` }; }
    ];
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dm-stage', serie: 8, titre: 'Le rouleau de scotch', bouton: '📦 Au scotch !', titreFin: 'Tous les cartons sont scotchés !', unite: ['carton bien scotché', 'cartons bien scotchés'],
      regles: ['Costaud te dit où coller le scotch ou les gommettes. <strong>Touche les arêtes ou les sommets</strong> du carton. Touche encore pour décoller.', 'N’oublie pas ce qui est caché derrière, en pointillés !'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const S = pick(NOMS), d = pick(FORMES), q = sac.pop()(S), aretes = q.genre === 'aretes';
        const zone = h('div', { class: 'dm-dessin', html: boite(...d, { lettres: S, px: 330, py: 230, clic: q.genre, face: q.face, fs: 19 }) });
        const els = [...zone.querySelectorAll(aretes ? '.dm-arete' : '.dm-sommet')], id = e => e.dataset.a || e.dataset.s, mis = () => els.filter(e => e.classList.contains('dm-mis')).map(id);
        let essais = 0, fait = false;
        els.forEach(e => {
          const t = id(e), nom = aretes ? `Arête ${nomArete(t.split('-').map(Number), S)}` : `Sommet ${S[t]}`;
          Object.entries({ tabindex: 0, role: 'button', 'aria-label': nom, 'aria-pressed': 'false' }).forEach(([k, v]) => e.setAttribute(k, v));
          const bascule = () => { if (fait || api.fini()) return; e.setAttribute('aria-pressed', e.classList.toggle('dm-mis')); MJ.U.sound('flip'); compte(); };
          e.addEventListener('click', bascule);
          e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); bascule(); } });
        });
        const n = q.bon.length, reste = h('span', { class: 'pill' }), bt = h('button', { type: 'button', class: 'btn', onclick: valider }, 'Valider');
        const compte = () => { reste.textContent = `${aretes ? 'Scotch' : 'Gommettes'} : ${mis().length} / ${n}`; };
        function valider() {
          if (fait || api.fini()) return;
          const m = mis(), ok = m.length === n && m.every(x => q.bon.includes(x));
          if (m.length !== n && !ok && m.length < n) { api.info.textContent = `Il en faut ${n} : il en manque ${n - m.length}.`; return; }
          if (!ok && !essais++) {
            els.forEach(e => { if (e.classList.contains('dm-mis') && !q.bon.includes(id(e))) { e.classList.remove('dm-mis'); e.setAttribute('aria-pressed', 'false'); } });
            compte();
            return api.essai('J’ai décollé ce qui était mal placé.');
          }
          fait = true; bt.remove(); zone.classList.add('dm-fige');
          els.forEach(e => { e.classList.remove('dm-mis'); e.classList.toggle('dm-juste', q.bon.includes(id(e))); });
          ok ? api.bon(q.why) : api.faux(q.why);
          api.continuer();
        }
        compte();
        api.stage.dataset.rep = q.bon.join('|');
        api.stage.replaceChildren(h('div', { class: 'dm-ordre', html: q.t }), h('div', { class: 'dm-ligne' }, h('img', { src: art.img.costaud, alt: '', class: 'dm-perso' }), zone, h('img', { src: art.img.scotch, alt: '', class: 'dm-perso', style: 'height:90px' })), reste, bt);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dm-scotch'] = mount;
})(window.MJ);
