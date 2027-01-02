/* Navigation du site (routes avec #, compatible GitHub Pages et ouverture directe du fichier).
   #/                 accueil et choix du niveau
   #/5e               chapitres du niveau
   #/5e/escape        escape games du niveau
   #/5e/ch07          page du chapitre et ses jeux
   #/5e/ch07/dominos  un jeu */
(function (MJ) {
  const { h, $, esc } = MJ.U;
  const app = $('#app'), crumbs = $('#crumbs');
  let unmount = null;

  /* ----- Barre du haut ----- */
  const chip = $('#pseudo-chip');
  const refreshChip = () => { const p = MJ.Store.pseudo(); chip.textContent = p ? '🏴‍☠️ ' + p : ''; };
  chip.addEventListener('click', () => MJ.Store.ask(() => render()));
  MJ.Store.onChange = refreshChip;
  const btnSon = $('#btn-son');
  const refreshSon = () => { btnSon.textContent = MJ.U.muted ? '🔇' : '🔊'; };
  btnSon.addEventListener('click', () => { MJ.U.muted = !MJ.U.muted; try { localStorage.setItem('mj.muted', MJ.U.muted ? '1' : '0'); } catch {} refreshSon(); });

  function setCrumbs(list) {
    crumbs.innerHTML = '';
    list.forEach(([label, href], i) => {
      if (i) crumbs.append(h('span', { class: 'sep' }, '›'));
      crumbs.append(href ? h('a', { href }, label) : h('span', {}, label));
    });
  }

  /* ----- Pages ----- */
  function pageAccueil() {
    document.body.dataset.theme = 'accueil';
    setCrumbs([]);
    const carteNiveau = n => {
      const nbJeux = n.chapitres.filter(c => c.games).length;
      return h(n.ouvert ? 'a' : 'div', { class: 'level-card' + (n.ouvert ? '' : ' locked'), href: n.ouvert ? `#/${n.id}` : null, style: `background:${n.couleur}` },
        h('span', { class: 'tag' }, n.ouvert ? `${nbJeux} chapitre${nbJeux > 1 ? 's' : ''} jouable${nbJeux > 1 ? 's' : ''}` : 'Bientôt'),
        h('div', { class: 'big' }, n.nom),
        h('div', { class: 'sub' }, n.ouvert ? `${n.chapitres.length} chapitres` : 'En préparation'));
    };
    app.append(
      h('section', { class: 'hero' },
        h('div', {},
          h('h1', {}, 'Les maths, ça se joue !'),
          h('p', {}, 'Choisis ton niveau, puis un chapitre : chaque chapitre a son univers et ses mini-jeux pour réviser le cours en t’amusant.')),
        h('div', { class: 'hero-art float', html: heroArt() })),
      ...MJ.Ecoles.bloc(carteNiveau)
    );
  }

  function pageNiveau(nid) {
    const n = MJ.DATA.niveau(nid);
    if (!n) return notFound();
    document.body.dataset.theme = 'accueil';
    setCrumbs([['Accueil', '/'], [n.nom]]);
    const cards = n.chapitres.map(c => {
      const ok = !!c.games;
      const art = ok && MJ.ART[c.theme];
      return h(ok ? 'a' : 'div', { class: 'chap-card' + (ok ? '' : ' soon'), href: ok ? `#/${nid}/${c.id}` : null },
        h('div', { class: 'num', html: art ? art.chapIcon(c) : String(c.num) }),
        h('div', {},
          h('div', { class: 'title' }, `${c.num}. ${c.titre}`),
          h('div', { class: 'meta' }, ok ? `${c.univers} · ${c.games.filter(g => g.groupe !== 'off').length} jeux` : 'Jeux bientôt disponibles')));
    });
    const nb = (n.escapes || []).length;
    const bandeau = nb ? h('a', { class: 'video-card escape-bandeau', href: `#/${nid}/escape` }, h('img', { src: n.escapes[0].img, alt: '' }),
      h('span', { class: 'video-card-txt' }, h('b', {}, `Escape games de ${n.nom}`), h('span', {}, 'Des énigmes de maths à résoudre avant la fin du temps.')), h('span', { class: 'btn' }, 'Découvrir')) : '';
    app.append(h('h1', {}, `Niveau ${n.nom}`), h('p', {}, 'Les chapitres suivent la progression de la classe.'), h('div', { class: 'chapters' }, cards), bandeau);
  }

  /* Escape games d'un niveau : liste « escapes » du niveau dans js/data.js */
  function pageEscapes(nid) {
    const n = MJ.DATA.niveau(nid);
    if (!n || !(n.escapes || []).length) return notFound();
    document.body.dataset.theme = 'accueil';
    setCrumbs([['Accueil', '/'], [n.nom, `#/${nid}`], ['Escape games']]);
    app.append(h('h1', {}, `Escape games de ${n.nom}`), ...n.escapes.map(x => h('article', { class: 'escape-fiche' },
      h('a', { class: 'escape-img', href: x.url, tabindex: '-1', 'aria-hidden': 'true' }, h('img', { src: x.img, alt: '' })),
      h('div', {},
        h('span', { class: 'escape-periode' }, x.periode), h('h2', {}, x.titre), h('p', {}, x.resume),
        h('h3', {}, 'Les maths de cet escape game'),
        h('ul', {}, n.chapitres.filter(c => x.chapitres[c.num]).map(c => h('li', {}, h('a', { href: `#/${nid}/${c.id}` }, `${c.num}. ${c.titre}`), ` : ${x.chapitres[c.num]}`))),
        h('a', { class: 'btn', href: x.url, 'aria-label': `Jouer à ${x.titre}` }, 'Jouer')))));
  }

  function pageChapitre(nid, cid) {
    const n = MJ.DATA.niveau(nid), c = MJ.DATA.chapitre(nid, cid);
    if (!c || !c.games) return notFound();
    const art = MJ.ART[c.theme];
    document.body.dataset.theme = c.theme;
    setCrumbs([['Accueil', '/'], [n.nom, `#/${nid}`], [`Ch. ${c.num}`]]);
    const carte = g => {
      const best = MJ.Store.best(`${nid}/${cid}/${g.id}`);
      const icone = g.type === 'exo' ? art.icon.exo(g.genre.replace('Partie ', '')) : art.icon[g.type](g);
      return h('a', { class: 'game-card' + (g.type === 'exo' ? ' exo' : ''), href: `#/${nid}/${cid}/${g.id}` },
        h('div', { class: 'icon', html: icone }),
        h('span', { class: 'kind' }, g.genre),
        h('h3', {}, g.nom),
        h('p', {}, g.resume),
        h('span', { class: 'best' }, best != null ? `🏆 Ton record : ${best}` : 'Pas encore joué'));
    };
    const groupe = id => c.games.filter(g => (g.groupe || 'B') === id).map(carte);
    const contenu = MJ.CONTENT[`${nid}/${cid}`] || {};
    const carnet = contenu.carnet ? h('section', { class: 'carnet-card' },
      art.img && (art.img.carnet || art.img.carte) ? h('img', { class: 'carnet-card-img', src: art.img.carnet || art.img.carte, alt: '' }) : null,
      h('div', { class: 'carnet-card-txt' },
        h('h2', {}, 'Le carnet de cours'),
        h('p', {}, 'Ouvre le carnet sur la partie du cours à revoir.'),
        h('div', { class: 'carnet-card-tabs' }, contenu.carnet.map(p =>
          h('button', { class: 'btn ghost small', onclick: () => MJ.Carnet.open(c, p.id) }, h('b', {}, p.num), ' ', p.court)))),
      art.img && (art.img.guide || art.img.pirate) ? h('img', { class: 'course-pirate', src: art.img.guide || art.img.pirate, alt: '' }) : null) : null;
    const videos = (c.videos || []).map(v => h('a', { class: 'video-card', href: v.url, target: '_blank', rel: 'noopener' },
      h('img', { src: `img/videos/${nid}.png`, alt: '' }),
      h('span', { class: 'video-card-txt' }, h('b', {}, v.titre), h('span', {}, v.resume)),
      h('span', { class: 'btn' }, 'Voir la vidéo')));
    const bloc = (titre, sous, cartes, classe = '') => cartes.length ? [h('h2', {}, titre), h('p', { class: 'sous' }, sous), h('div', { class: 'games' + classe }, cartes)] : [];
    const B = groupe('B');
    MJ.Calc.set({ actif: c.calculatrice });
    app.append(
      h('section', { class: 'chap-hero' },
        h('div', { html: art.scene(c) }),
        art.mascot && n.ecole !== 'primaire' ? h('img', { class: 'hero-mascot', src: art.mascot, alt: art.mascotAlt || 'Le perroquet pirate, mascotte du chapitre' }) : null,
        h('div', { class: 'overlay' },
          h('p', {}, `${n.nom} · Chapitre ${c.num} · ${c.titre}`),
          h('h1', {}, c.univers),
          h('p', {}, c.accroche))),
      carnet,
      ...(videos.length > 1 ? [h('section', { class: 'video-serie' }, h('h2', {}, 'Les vidéos du chapitre'), h('p', { class: 'sous' }, 'Touche une carte pour ouvrir la vidéo.'), h('div', { class: 'video-grille' }, videos))] : videos),
      ...bloc('S’entraîner sur le cours', 'Un exercice par grande partie du cours : complète avec les étiquettes ou tape ta réponse.', groupe('A')),
      ...bloc('Mini-jeux', n.ecole === 'primaire' ? 'Quatre jeux pour apprendre en s’amusant.' : 'Associer, ranger, viser, piloter : huit jeux pour réviser en s’amusant.', B, ' mini')
    );
  }

  /* Page des crédits : source et licence de chaque image, regroupées par univers */
  function pageCredits() {
    document.body.dataset.theme = 'accueil';
    setCrumbs([['Accueil', '/'], ['Crédits']]);
    const univers = MJ.DATA.niveaux.flatMap(n => n.chapitres.filter(c => c.theme).map(c => ({ c, n })));
    const blocs = Object.entries(MJ.ART).filter(([, a]) => a.credits && a.credits.length).map(([theme, a]) => {
      const ch = univers.find(u => u.c.theme === theme);
      const rows = a.credits.map(cr => {
        const premier = cr.vignette || cr.fichier.split(',')[0].trim();
        return h('tr', {},
          h('td', {}, h('img', { class: 'credit-thumb', src: `img/${theme}/${premier}`, alt: '' })),
          h('td', {}, h('strong', {}, cr.titre), h('br'), h('small', {}, cr.fichier)),
          h('td', {}, cr.auteur),
          h('td', {}, h('a', { href: cr.url, target: '_blank', rel: 'noopener' }, cr.site)),
          h('td', {}, cr.licence),
          h('td', {}, cr.usage));
      });
      return h('section', { class: 'credits-bloc' },
        h('h2', {}, ch ? `${ch.c.univers} (${ch.n.nom}, chapitre ${ch.c.num})` : a.nom || theme),
        h('div', { class: 'credits-scroll' }, h('table', { class: 'credits' },
          h('thead', {}, h('tr', {}, ['', 'Image', 'Auteur', 'Source', 'Licence', 'Utilisation'].map(t => h('th', {}, t)))),
          h('tbody', {}, rows))),
        a.sons ? h('p', {}, 'Sons : ', ...a.sons.flatMap((x, i) => [i ? ' ; ' : '', h('a', { href: x.url, target: '_blank', rel: 'noopener' }, x.titre), ` de ${x.auteur} (${x.site}, ${x.licence}), ${x.usage.toLowerCase()}`]), '.') : null);
    });
    app.append(
      h('h1', {}, 'Crédits'),
      h('p', {}, 'Les illustrations dessinées pour le site sont originales. Les autres images viennent de banques d’images libres de droits, sous licence CC0 (domaine public) : on peut les utiliser et les modifier librement, même sans citer l’auteur. Nous les citons quand même pour les remercier. Les images du CE1 et du CE2 viennent de Twemoji, sous licence Creative Commons BY 4.0 : il faut citer leur auteur. Les sons, les ambiances et la voix de synthèse sont cités avec elles.'),
      h('p', {}, h('strong', {}, '© Maths en jeux, reproduction interdite sans autorisation.'), ' Cela concerne les textes, les exercices, les jeux, les dessins originaux et les cours. Les images, sons, données et polices cités sur cette page n’en font pas partie : ils restent sous la licence indiquée pour chacun.'),
      ...blocs,
      h('section', { class: 'credits-bloc' },
        h('h2', {}, 'Données géographiques'),
        h('p', {}, 'Les contours des continents du planisphère et des globes viennent de ', h('a', { href: 'https://www.naturalearthdata.com/', target: '_blank', rel: 'noopener' }, 'Natural Earth'), ' (échelle 1:110 000 000), dans le domaine public.')),
      h('section', { class: 'credits-bloc' },
        h('h2', {}, 'Polices de caractères'),
        h('p', {}, 'Andika, Baloo 2, Nunito et STIX Two Text (lettres des formules), via ', h('a', { href: 'https://fonts.google.com/', target: '_blank', rel: 'noopener' }, 'Google Fonts'), ', sous licence SIL Open Font License 1.1.')),
      h('p', {}, h('a', { class: 'btn ghost', href: '/' }, 'Retour à l’accueil')));
  }

  function pageJeu(nid, cid, gid) {
    const n = MJ.DATA.niveau(nid), c = MJ.DATA.chapitre(nid, cid);
    const g = c && c.games && c.games.find(x => x.id === gid);
    if (!g || !MJ.GAMES[g.type]) return notFound();
    document.body.dataset.theme = c.theme;
    setCrumbs([['Accueil', '/'], [n.nom, `#/${nid}`], [`Ch. ${c.num}`, `#/${nid}/${cid}`], [g.nom]]);
    const zone = h('div');
    app.append(h('h1', {}, g.nom), zone);
    MJ.Calc.set({ actif: c.calculatrice, jeu: { zone, regle: g.calculatrice } });
    const go = () => {
      unmount = MJ.GAMES[g.type](zone, {
        content: MJ.CONTENT[`${nid}/${cid}`],
        art: MJ.ART[c.theme],
        scoreId: `${nid}/${cid}/${g.id}`,
        backHref: `#/${nid}/${cid}`,
        game: g,
        chapitre: c
      });
    };
    if (!MJ.Store.pseudo()) MJ.Store.ask(go); else go();
  }

  function notFound() {
    document.body.dataset.theme = 'accueil';
    setCrumbs([['Accueil', '/']]);
    app.append(h('h1', {}, 'Oups, page introuvable'), h('p', {}, h('a', { class: 'btn', href: '/' }, "Retour à l'accueil")));
  }

  function heroArt() {
    return `<svg viewBox="0 0 400 300" role="img" aria-label="Des symboles de maths qui jouent">
      <circle cx="200" cy="160" r="120" fill="#fff" opacity=".6"/>
      <g font-family="Baloo 2" font-weight="800" text-anchor="middle" stroke="#2b2250" stroke-width="2.5" paint-order="stroke">
        <text x="120" y="130" font-size="90" fill="#ff8a3d">+</text>
        <text x="280" y="120" font-size="80" fill="#6c4cf5">÷</text>
        <text x="200" y="210" font-size="110" fill="#2fb3a6">π</text>
        <text x="110" y="250" font-size="64" fill="#ff5fa2">%</text>
        <text x="300" y="250" font-size="70" fill="#ffcf4a">×</text>
      </g>
      <g fill="#2b2250"><circle cx="186" cy="150" r="5"/><circle cx="214" cy="150" r="5"/></g>
      <path d="M186 168 q14 12 28 0" stroke="#2b2250" stroke-width="4" fill="none" stroke-linecap="round"/>
    </svg>`;
  }

  /* ----- Routeur ----- */
  function render() {
    if (unmount) { unmount(); unmount = null; }
    MJ.U.closeModal();
    MJ.Carnet && MJ.Carnet.close();
    app.innerHTML = '';
    MJ.Calc.set();
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    /* Comptes des familles : seulement sur le site hébergé (serveur/www/js/comptes.js) */
    if (MJ.Comptes && MJ.Comptes.avant(parts, app)) { window.scrollTo(0, 0); return; }
    if (parts.length === 0) pageAccueil();
    else if (parts[0] === 'credits') pageCredits();
    else if (parts.length === 1) pageNiveau(parts[0]);
    else if (parts.length === 2 && parts[1] === 'escape') pageEscapes(parts[0]);
    else if (parts.length === 2) pageChapitre(parts[0], parts[1]);
    else pageJeu(parts[0], parts[1], parts[2]);
    if (MJ.Comptes) MJ.Comptes.apres(parts, app);
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  window.addEventListener('hashchange', render);
  refreshChip(); refreshSon();
  render();
  if (!MJ.Store.pseudo() && !location.hash.split('/')[3] && !location.hash.startsWith('#/credits')) MJ.Store.ask();
})(window.MJ);
