/* Moteur des escape games (un dossier par période : 5e-p1, 5e-p2…).
   MJ.Escape.demarrer(jeu) affiche l’accueil, puis les lieux, les énigmes, le chrono, les aides et le bilan.
   jeu = { id, titre, …, lieux, zones, enigmes, bilan } : 5e-p1 (salles autour d’un poste central, pièces d’un code) et 5e-p2 (exploration : sac, plan, passages).
   Tout est tiré du « numéro de mission » : même numéro = mêmes nombres et mêmes codes, sur n’importe quel appareil.
   Rien n’est envoyé : la partie en cours reste dans le navigateur. À charger après js/ui.js. */
(function (MJ) {
  const U = MJ.U, { h, $ } = U;
  const E = MJ.Escape = {};

  /* ---------- Hasard reproductible ---------- */
  E.hasard = function (graine) {
    let a = graine >>> 0;
    const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    for (let i = 0; i < 5; i++) r();
    const R = { ent: (x, y) => x + Math.floor(r() * (y - x + 1)), un: t => t[Math.floor(r() * t.length)] };
    R.melange = t => { const b = t.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    return R;
  };

  /* ---------- Nombres et textes ---------- */
  E.fr = x => U.dec(x).replace('-', '−');
  /* « 57° », « 45 % », « 20 m² », « 12 h »… : l’unité est facultative */
  E.lire = s => { const n = U.lireNombre(String(s || '').replace(/(°c|°|%|km\/h|min|kg|s|[dc]?m²|[dc]?m2|m|bidons?|dalles?|batteries|capsules?|bars?|heures?|dattes|figues|galettes)\s*$/i, '')); return n ? n.n / n.d : null; };
  E.egal = (s, v) => { const n = E.lire(s); return n != null && Math.abs(n - v) < 1e-9; };
  const typo = s => s.replace(/ ([:;!?»%€])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (m²|dm²|cm²|ha|cm|m|L|h|s|min|bars?)(?![a-zà-ÿ])/g, '$1\u00a0$2');
  E.typo = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) { const t = w.currentNode, n = typo(t.data); if (n !== t.data) t.data = n; } return el; };
  /* « _x_ » dans un message s’affiche en italique arrondi, comme dans le cours */
  const afficher = (el, t) => { el.textContent = typo(t); if (/_\w+_/.test(t)) el.innerHTML = el.innerHTML.replace(/_([a-z]+)_/g, '<i class="var">$1</i>'); };
  const chrono = s => { const n = Math.abs(Math.round(s)); return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; };
  const duree = s => { const m = Math.floor(s / 60); return m ? `${m} min ${String(Math.round(s % 60)).padStart(2, '0')} s` : `${Math.round(s)} s`; };

  /* ---------- Petits composants pour les énigmes ---------- */
  E.champ = ({ label, unite = '', large = 5, texte = false, valeur = '' }) => {
    const i = h('input', { class: 'champ', type: 'text', inputmode: texte ? 'text' : 'decimal', autocomplete: 'off', spellcheck: 'false', 'aria-label': label, style: `width:${large + 1.6}ch`, value: valeur });
    i.addEventListener('input', () => i.classList.remove('faux'));
    return { el: h('span', { class: 'champ-bloc' }, i, unite ? h('span', {}, unite) : null), i, get v() { return i.value; }, marque(ok) { i.classList.toggle('faux', !ok); i.classList.toggle('juste', ok); if (ok) i.readOnly = true; } };
  };
  E.bouton = (t, f, cl = '') => h('button', { class: 'btn ' + cl, type: 'button', onclick: f }, t);
  E.svg = (vb, corps, aria, cl = '') => `<svg viewBox="${vb}" class="fig ${cl}" ${aria ? `role="img" aria-label="${aria}"` : 'aria-hidden="true"'}>${corps}</svg>`;
  E.entree = (racine, f) => racine.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.champ')) f(); });

  /* ---------- Partie ---------- */
  const COUT = { erreur: 15, pouce: 30, solution: 120 };
  let J, S, D, racine, tic = 0, ouverte = null;
  const cle = () => 'mj.escape.' + J.id;
  const garder = () => { try { localStorage.setItem(cle(), JSON.stringify(S)); } catch {} };
  const reprendre = () => { try { const s = JSON.parse(localStorage.getItem(cle()) || 'null'); return s && J.lieux[s.lieu] ? s : null; } catch { return null; } };
  const tirer = mission => { const d = {}; J.enigmes.forEach((e, i) => { d[e.id] = e.tirage(E.hasard(mission * 97 + i * 7919), d); }); return d; };
  const enigme = id => J.enigmes.find(e => e.id === id);

  E.fait = id => !!S.faits[id];
  E.etat = () => S;
  E.donnees = id => D[id];

  /* Mots propres à l’histoire : un jeu peut tous les changer avec « mots » (voir 5e-p2/enigmes.js) */
  const MOTS = {
    equipe: 'Nom d’équipage', exemple: 'Les Comètes', numero: 'Numéro de mission', partie: 'Mission', commencer: 'Commencer la mission', reprendre: 'Reprendre la mission', nouvelle: 'Nouvelle mission', fin: 'accomplie',
    jauge: 'O₂', reserve: 'Oxygène restant', secours: 'Secours', apres: 'réserve de secours', carnet: 'Carnet de bord', but: 'Mission',
    bientot: 'Plus que 5 minutes d’oxygène ! Les rappels de cours sont gratuits.', vide: 'Réservoir principal vide ! J’ouvre la réserve de secours : on continue, mais dépêche-toi.'
  };
  let M = MOTS;

  E.demarrer = function (jeu) {
    J = jeu; M = { ...MOTS, ...jeu.mots }; racine = $('#escape');
    document.title = J.titre;
    if (/[?&]prof/.test(location.search) || location.hash === '#prof') return ficheProf();
    accueil();
  };

  function accueil() {
    clearInterval(tic); document.body.className = 'esc accueil'; if (E.finMusique) E.finMusique(); ambiance();
    const ancienne = reprendre();
    let pseudo = ''; try { pseudo = localStorage.getItem('mj.pseudo') || ''; } catch {}
    const nom = h('input', { type: 'text', maxlength: 24, value: ancienne ? ancienne.equipe : pseudo, placeholder: M.exemple, 'aria-label': M.equipe, autocomplete: 'off' });
    const num = h('input', { type: 'text', inputmode: 'numeric', maxlength: 4, value: String(U.rand(1000, 9999)), 'aria-label': M.numero, autocomplete: 'off' });
    const err = h('p', { class: 'erreur', role: 'alert' });
    const partir = () => {
      const m = Number(num.value.trim());
      if (!/^\d{4}$/.test(num.value.trim())) { err.textContent = `${M.numero} : il faut 4 chiffres.`; num.focus(); return; }
      S = { mission: m, equipe: nom.value.trim() || M.exemple, reste: J.minutes * 60, joue: 0, faits: {}, aides: {}, erreurs: {}, detail: {}, objets: [], notes: [], vus: {}, lieu: J.depart, fini: false };
      D = tirer(m); garder(); jouer(true);
    };
    racine.replaceChildren(E.typo(h('div', { class: 'accueil-page' },
      h('div', { class: 'accueil-decor', html: J.affiche() }),
      h('div', { class: 'accueil-carte' },
        h('p', { class: 'sur' }, J.sur), h('h1', {}, J.titre), ...J.histoire.map(t => h('p', {}, t)),
        ancienne && !ancienne.fini ? h('div', { class: 'reprise' }, h('p', {}, `${M.partie} ${ancienne.mission} en cours (${ancienne.equipe}).`),
          E.bouton(M.reprendre, () => { S = ancienne; D = tirer(S.mission); jouer(false); })) : null,
        h('div', { class: 'accueil-champs' },
          h('label', {}, h('b', {}, M.equipe), nom, h('small', {}, 'Un nom inventé, pas ton vrai nom.')),
          h('label', {}, h('b', {}, M.numero), num, h('small', {}, 'Même numéro, mêmes codes.'))),
        err, E.bouton(ancienne && !ancienne.fini ? M.nouvelle : M.commencer, partir, ancienne && !ancienne.fini ? 'clair' : ''),
        h('p', { class: 'petit' }, 'La partie est gardée sur cet appareil. Rien n’est envoyé sur Internet. ', h('a', { href: '../../index.html#/credits', target: '_blank', rel: 'noopener' }, 'Crédits des images et des sons'), h('br'), '© Maths en jeux, reproduction interdite sans autorisation (sauf images et sons cités dans les crédits).')))));
  }

  /* ---------- Écran de jeu ---------- */
  let main = null; // objet du sac tenu en main
  const signeSon = () => U.muted ? '🔇' : J.fond && E.sansFond ? '🔉' : '🔊';
  /* Musique de fond (facultative) : jeu.fond(S) donne sa boucle ; elle baisse pendant une épreuve ou une animation, et se tait pendant une scène en plein écran */
  let scenePleine = false;
  const ambiance = E.ambiance = () => { if (J.fond && E.fond) E.fond(!S || S.fini || scenePleine || !document.body.classList.contains('jeu') ? null : J.fond(S), cineEnCours ? .55 : ouverte ? .5 : 1); };
  let elTemps, elJauge, elScene, elParole, elPieces;
  function jouer(debut) {
    document.body.className = 'esc jeu';
    elTemps = h('b', {}); elJauge = h('i'); elPieces = h('div', { class: 'pieces' });
    elScene = h('div', { class: 'scene' }); elParole = h('p', { 'aria-live': 'polite' });
    const son = h('button', { class: 'rond', type: 'button', title: 'Couper ou remettre le son', 'aria-label': 'Son', onclick: () => {
      // avec une musique de fond, trois réglages : tout, sans la musique de fond, rien
      if (J.fond && !U.muted && !E.sansFond) E.sansFond = true; else { U.muted = !U.muted; E.sansFond = false; }
      if (U.muted && E.silence) { E.silence(); E.finMusique(); } try { localStorage.setItem('mj.muted', U.muted ? '1' : '0'); localStorage.setItem('mj.sansfond', E.sansFond ? '1' : '0'); } catch {}
      son.textContent = signeSon(); ambiance(); if (J.fond) E.dire(U.muted ? 'Son coupé.' : E.sansFond ? 'Musique de fond coupée, les bruitages restent.' : 'Son et musique de fond remis.');
    } }, signeSon());
    racine.replaceChildren(
      h('header', { class: 'hud' },
        h('div', { class: 'o2', role: 'timer', 'aria-label': M.reserve }, h('span', {}, M.jauge), h('div', { class: 'jauge' }, elJauge), elTemps),
        elPieces,
        h('div', { class: 'outils' },
          h('button', { class: 'outil', type: 'button', onclick: montrer }, 'Montrer les zones'),
          ...(J.outils || []).map(o => h('button', { class: 'outil', type: 'button', onclick: () => { if (!cineEnCours) o.f(); } }, o.nom)),
          h('button', { class: 'outil', type: 'button', onclick: carnet }, M.carnet), son,
          h('button', { class: 'rond', type: 'button', title: 'Quitter la partie (elle est gardée)', 'aria-label': 'Quitter', onclick: () => { if (!cineEnCours) accueil(); } }, '✕'))),
      elScene,
      h('footer', { class: 'parole' }, h('img', { src: J.guide.img, alt: J.guide.nom }), elParole));
    elScene.addEventListener('click', e => { const g = e.target.closest('[data-z]'); if (g) agir(g.dataset.z); });
    elScene.addEventListener('keydown', e => { const g = e.target.closest('[data-z]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); agir(g.dataset.z); } });
    elScene.addEventListener('pointermove', lampe); elScene.addEventListener('pointerdown', lampe);
    elScene.addEventListener('focusin', e => { const g = e.target.closest('[data-z]'); if (g) { const b = g.getBoundingClientRect(); lampe({ clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }); } });
    E.aller(S.lieu, true);
    E.dire(debut ? J.lieux[S.lieu].parole() : `Content de te revoir. ${J.lieux[S.lieu].parole()}`);
    if (elScene.scrollWidth > elScene.clientWidth + 20) elParole.textContent += ' Fais glisser le décor pour voir toute la pièce.';
    clearInterval(tic); tic = setInterval(battre, 1000); afficherTemps();
    if (S.fini) bilan(); else if (debut && E.EFFETS && E.EFFETS.ouverture) ouvrirHistoire();
  }
  /* Au début d’une partie : la scène d’ouverture, puis l’objectif (voir ouverture.js) */
  async function ouvrirHistoire() {
    document.body.classList.add('ouvre'); await E.cine({ id: 'ouverture' }); document.body.classList.remove('ouvre');
    dessiner(); E.dire(J.lieux[S.lieu].parole()); await E.montrerBut(); E.dire(J.lieux[S.lieu].parole());
  }
  function battre() {
    if (document.hidden || S.fini || cineEnCours || E.enPause) return;
    S.reste--; S.joue++;
    if (S.reste === 0) secours();
    if (S.reste === 300) { E.dire(M.bientot); E.bruitage('alerte'); }
    if (S.joue % 5 === 0) garder();
    afficherTemps();
  }
  function secours() { if (E.BRUITS.alerte) E.bruitage('alerte'); else U.sound('boom'); E.dire(M.vide); }
  function afficherTemps() {
    const total = J.minutes * 60, p = Math.max(0, S.reste / total);
    elTemps.textContent = S.reste >= 0 ? chrono(S.reste) : M.secours + ' ' + chrono(S.reste);
    elJauge.style.width = p * 100 + '%';
    racine.querySelector('.o2').classList.toggle('bas', S.reste < 300);
    elScene.style.setProperty('--danger', Math.min(1, 1 - p).toFixed(2));
    if (J.piste) J.piste(elPieces, S);
    ambiance();
  }
  function perdre(s) {
    const avant = S.reste; S.reste -= s; if (avant > 0 && S.reste <= 0) { secours(); if (S.reste === 0) S.reste = -1; }
    afficherTemps(); garder();
    const f = h('span', { class: 'perte' }, `−${s < 60 ? s + ' s' : s / 60 + ' min'}`); racine.querySelector('.o2').append(f); setTimeout(() => f.remove(), 1500);
  }
  /* Temps regagné (courses de 3e-p2) */
  E.regagner = s => { S.reste = Math.min(J.minutes * 60, S.reste + s); afficherTemps(); garder(); const f = h('span', { class: 'perte gain' }, `+${s} s`); racine.querySelector('.o2').append(f); setTimeout(() => f.remove(), 1500); };
  function lampe(e) {
    const c = elScene.querySelector('#faisceau'); if (!c) return;
    const svg = elScene.querySelector('svg'), m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    c.setAttribute('cx', p.x); c.setAttribute('cy', p.y);
  }
  function dessiner() {
    const l = J.lieux[S.lieu], x = elScene.scrollLeft;
    elScene.innerHTML = l.decor(); elScene.scrollLeft = x;
    if (J.sac) return sac();
    if (J.piste) return J.piste(elPieces, S);
    elPieces.replaceChildren(...J.pieces.map(p => { const v = S.objets.includes(p.id); return h('span', { class: 'piece' + (v ? ' eue' : ''), title: v ? `${p.nom} : ${E.fr(p.valeur(D))}` : `${p.nom} : à trouver` }, h('b', { class: 'signe' }, p.signe), v ? E.fr(p.valeur(D)) : '?'); }));
  }
  E.dessiner = dessiner;
  /* Sac (facultatif) : jeu.sac = { id: { nom, img } }. On touche un objet pour le prendre en main (un autre le remplace), puis l’endroit où s’en servir :
     jeu.utiliser(lieu, zone, objet) renvoie true si l’objet sert ici. */
  function sac() {
    const L = Object.keys(J.sac).filter(id => S.objets.includes(id)); if (!L.includes(main)) main = null;
    elPieces.className = 'pieces sac';
    elPieces.replaceChildren(h('span', { class: 'sac-nom' }, 'Sac'), ...L.map(id => h('button', { class: 'objet', type: 'button', title: J.sac[id].nom, 'aria-label': J.sac[id].nom, 'aria-pressed': String(main === id), html: J.sac[id].img, onclick: () => { if (cineEnCours) return; main = main === id ? null : id; U.sound('pop'); sac(); E.dire(main ? `Tu tiens ${J.sac[id].nom}. Touche l’endroit où tu veux t’en servir.` : `Tu ranges ${J.sac[id].nom}.`); } })), L.length ? '' : h('span', { class: 'sac-vide' }, 'vide'));
    elScene.classList.toggle('tient', !!main);
  }
  E.jeter = id => { S.objets = S.objets.filter(o => o !== id); garder(); };
  E.marquer = id => { S.faits[id] = S.joue || 1; garder(); };
  E.vu = lieu => !!S.vus[lieu];
  E.aller = function (lieu, muet) {
    if (E.finMusique) E.finMusique();
    S.lieu = lieu; S.vus[lieu] = 1; garder(); dessiner(); ambiance();
    elScene.classList.remove('entree'); void elScene.offsetWidth; elScene.classList.add('entree');
    elScene.scrollLeft = (elScene.scrollWidth - elScene.clientWidth) / 2;
    if (!muet) { E.bruitage('porte'); E.dire(J.lieux[lieu].parole()); }
  };
  /* Si une console est ouverte, elle cache le bandeau du bas : le message s’affiche aussi dedans */
  E.dire = t => { afficher(elParole, t); const m = ouverte && ouverte.f.querySelector('.message'); if (m && !ouverte.f.querySelector('.finie')) { m.className = 'message'; afficher(m, t); } };
  E.noter = (id, titre, html) => { if (S.notes.some(n => n.id === id)) return; S.notes.push({ id, titre, html }); garder(); };
  E.prendre = id => { if (!S.objets.includes(id)) { S.objets.push(id); garder(); U.sound('pop'); } };
  E.a = id => S.objets.includes(id);
  function agir(z) {
    if (main && !cineEnCours && J.zones[S.lieu][z]) {
      const o = main; if (J.utiliser(S.lieu, z, o)) { main = null; sac(); return; }
      if (!(J.passages && J.passages(z))) { U.sound('bad'); return E.dire(`Ça ne marche pas : ${J.sac[o].nom} ne sert à rien ici.`); }
    }
    const f = J.zones[S.lieu][z]; if (!f || cineEnCours) return;
    if (typeof f === 'string') { U.sound('pop'); E.dire(f); } else f();
  }
  /* ---------- Animation d’une épreuve réussie : la caméra zoome sur l’objet réparé, qui se remet en marche ---------- */
  let cineEnCours = false;
  E.occupe = () => cineEnCours;
  E.cine = async function (e) {
    const fx = E.EFFETS && E.EFFETS[e.id]; if (!fx || !racine.contains(elScene)) return;
    const calme = matchMedia('(prefers-reduced-motion: reduce)').matches; E.bruitage(fx.son);
    if (fx.plein && calme) return;
    cineEnCours = true; scenePleine = !!fx.plein && !fx.fond; ambiance(); const anims = [], attendre = ms => new Promise(ok => { const t = setTimeout(ok, ms); passer.push(() => { clearTimeout(t); ok(); }); }), passer = [];
    if (fx.plein) elScene.innerHTML = fx.decor();
    // sons et répliques qui arrivent en cours de scène
    const minuteurs = [...(fx.sons || []).map(([t, n]) => setTimeout(E.bruitage, t, n)), ...(fx.dire || []).map(([t, d]) => setTimeout(E.dire, t, d))];
    const svg = elScene.querySelector('svg'), calque = document.createElementNS('http://www.w3.org/2000/svg', 'g'); calque.setAttribute('class', 'fx'); calque.setAttribute('pointer-events', 'none'); svg.append(calque);
    const k = {
      tous: q => [...svg.querySelectorAll(q)],
      ajoute(t) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = t; calque.append(g); return g; },
      anime(q, etapes, o) { if (calme) return; const el = typeof q === 'string' ? svg.querySelector(q) : q; if (el) anims.push(el.animate(etapes, { easing: 'linear', ...o })); }
    };
    const saut = h('button', { class: 'passer', type: 'button', onclick: () => { passe = true; if (E.silence) E.silence(); passer.forEach(f => f()); } }, 'Passer'); let passe = false; elScene.after(saut);
    const cadre = () => elScene.getBoundingClientRect(); let zoom = null;
    if (!calme && !fx.plein) {
      const [x, y, w, hh] = fx.vue;
      if (elScene.scrollWidth > elScene.clientWidth + 20) elScene.scrollLeft = (x + w / 2) / 1600 * svg.getBoundingClientRect().width - elScene.clientWidth / 2;
      const m = svg.getScreenCTM(), c = new DOMPoint(x + w / 2, y + hh / 2).matrixTransform(m), b = svg.getBoundingClientRect(), z = cadre(), s = Math.max(1, Math.min(2.1, z.width / (w * m.a), z.height / (hh * m.a)) * .97);
      if (s > 1.02) { svg.style.transformOrigin = `${c.x - b.left}px ${c.y - b.top}px`; 
        // la caméra ne sort jamais du décor
        const borne = (c0, a0, a1, z0, z1) => Math.min(z0 - c0 + s * (c0 - a0), Math.max(z1 - c0 - s * (a1 - c0), (z0 + z1) / 2 - c0));
        zoom = svg.animate([{ transform: 'none' }, { transform: `translate(${borne(c.x, b.left, b.right, z.left, z.right)}px,${borne(c.y, b.top, b.bottom, z.top, z.bottom)}px) scale(${s})` }], { duration: 450, easing: 'ease-in-out', fill: 'forwards' }); }
    }
    fx.jouer(k); if (calme) calque.replaceChildren();
    await attendre(calme ? 900 : fx.ms);
    const p = J.pieces.find(q => q.id === e.cristal);
    if (p && !passe) {
      E.bruitage('cristal'); const [x, y, w, hh] = fx.vue, v = `translate(${x + w / 2}px,${y + hh / 2}px) `, g = k.ajoute(E.dessinCristal(p.signe, E.fr(p.valeur(D)))).firstChild; g.style.transform = v;
      k.anime(g, [{ transform: v + 'scale(0) rotate(-90deg)', opacity: 1 }, { transform: v + 'scale(1.15)', offset: .22 }, { transform: v + 'scale(1)', offset: .3 }, { transform: v + 'scale(1)', opacity: 1, offset: .8 }, { transform: v + 'translateY(-260px) scale(.1)', opacity: 0 }], { duration: 2300, easing: 'ease-in-out', fill: 'forwards' });
      const vu = elPieces.children[J.pieces.indexOf(p)]; if (vu && !calme) anims.push(vu.animate([{ transform: 'none' }, { transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 600, delay: 2000 })); await attendre(2300);
    }
    if (zoom && !passe) { zoom.reverse(); await attendre(450); }
    minuteurs.forEach(clearTimeout); anims.forEach(a => a.cancel()); if (zoom) zoom.cancel(); svg.style.transformOrigin = ''; calque.remove(); saut.remove(); cineEnCours = scenePleine = false; ambiance();
  };

  function montrer() {
    const svg = elScene.querySelector('svg'); svg.querySelectorAll('.repere').forEach(r => r.remove());
    svg.querySelectorAll('[data-z]').forEach(g => {
      const b = (g.querySelector('.cible') || g).getBBox(), c = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      c.setAttribute('class', 'repere'); c.innerHTML = `<circle cx="${b.x + b.width / 2}" cy="${b.y + b.height / 2}" r="30"/><circle cx="${b.x + b.width / 2}" cy="${b.y + b.height / 2}" r="9"/>`;
      svg.append(c); setTimeout(() => c.remove(), 3000);
    });
  }

  /* ---------- Fenêtres ---------- */
  function fenetre(titre, sur, corps, cl = '') {
    fermer();
    const avant = document.activeElement;
    const f = h('div', { class: 'voile' }, h('section', { class: 'console ' + cl, role: 'dialog', 'aria-modal': 'true', 'aria-label': titre },
      h('header', {}, h('div', {}, sur ? h('span', { class: 'sur' }, sur) : null, h('h2', {}, titre)), h('button', { class: 'rond', type: 'button', 'aria-label': 'Fermer', onclick: fermer }, '✕')), corps));
    f.addEventListener('pointerdown', e => { if (e.target === f) fermer(); });
    f.addEventListener('keydown', e => {
      if (e.key === 'Escape') fermer();
      if (e.key !== 'Tab') return;
      const t = [...f.querySelectorAll('button:not(:disabled),input,a[href],[tabindex="0"]')].filter(x => x.getClientRects().length); if (!t.length) return;
      if (e.shiftKey && document.activeElement === t[0]) { e.preventDefault(); t.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === t.at(-1)) { e.preventDefault(); t[0].focus(); }
    });
    ouverte = { f, avant }; ambiance(); racine.append(E.typo(f)); f.querySelector('header button').focus({ preventScroll: true });
    return f;
  }
  function fermer() { if (!ouverte) return; const { f, avant } = ouverte; ouverte = null; f.remove(); ambiance(); const q = E.quandFerme; if (q) { E.quandFerme = null; q(); } if (avant && avant.isConnected) avant.focus({ preventScroll: true }); }
  E.fermer = fermer;
  E.fenetre = fenetre;
  E.perdre = perdre;

  E.ouvrir = function (id) {
    const e = enigme(id), d = D[id];
    if (E.fait(id)) { E.dire(e.apres || 'Ce système est réparé.'); U.sound('pop'); return; }
    const manque = e.besoin && e.besoin(); if (manque) { E.dire(manque); U.sound('bad'); return; }
    if (E.changerFamille) E.changerFamille(id);
    if (E.finMusique) E.finMusique();
    if (e.ouverture) e.ouverture(d);
    const zone = h('div', { class: 'zone' }), msg = h('p', { class: 'message', role: 'status' }), aides = h('div', { class: 'aides' }), boutons = h('div', { class: 'aide-boutons' });
    let fini = false;
    const ctx = {
      d, zone, etat: S.detail[id] = S.detail[id] || {}, garder,
      info: t => { msg.className = 'message'; afficher(msg, t); },
      bien: t => { U.sound('good'); msg.className = 'message bien'; afficher(msg, t); garder(); },
      non: t => {
        S.erreurs[id] = (S.erreurs[id] || 0) + 1; U.sound('bad'); perdre(COUT.erreur);
        msg.className = 'message non'; afficher(msg, t + (S.erreurs[id] === 3 && !S.aides[id] ? ' Besoin d’aide ? Le rappel de cours est gratuit.' : ''));
      },
      ok: t => {
        if (fini) return; fini = true;
        S.faits[id] = S.joue || 1; delete S.detail[id]; if (e.gain) e.gain(d); garder(); U.sound('good'); dessiner();
        msg.className = 'message bien'; afficher(msg, t); boutons.remove(); zone.classList.add('finie'); zone.querySelectorAll('input,button').forEach(x => { x.disabled = true; });
        const suite = E.bouton('Continuer', async () => { fermer(); await E.cine(e); if (e.suite) e.suite(d); }); msg.after(suite); suite.focus();
        E.dire(e.victoire || e.apres);
      }
    };
    const aider = (niveau, titre, html, cout) => {
      const deja = (S.aides[id] || 0) >= niveau;
      if (!deja) { S.aides[id] = niveau; if (cout) perdre(cout); garder(); }
      aides.replaceChildren(E.typo(h('div', { class: 'aide' }, h('b', {}, titre), h('div', { html }))));
      aides.scrollIntoView({ block: 'nearest' }); peindre();
    };
    const peindre = () => {
      const n = S.aides[id] || 0;
      boutons.replaceChildren(
        E.bouton('Rappel de cours', () => aider(1, 'Rappel de cours', e.rappel), 'clair'),
        E.bouton(n >= 2 ? 'Coup de pouce' : 'Coup de pouce (−30 s)', () => aider(2, 'Coup de pouce', e.pouce(d), COUT.pouce), 'clair'),
        n >= 2 ? E.bouton(n >= 3 ? 'Solution' : 'Solution (−2 min)', () => aider(3, 'Solution', e.solution(d), COUT.solution), 'clair') : null);
      [...boutons.childNodes].forEach(b => { if (b.nodeType === 3) b.remove(); });
    };
    peindre();
    fenetre(e.titre, e.partie, h('div', { class: 'corps' }, h('p', { class: 'consigne' }, typeof e.consigne === 'function' ? e.consigne(d) : e.consigne), zone, msg, aides, boutons), 'e-' + id);
    e.rendu(ctx); E.typo(zone);
  };

  function carnet() {
    const c = h('div', { class: 'corps' });
    c.append(h('div', { class: 'buts' }, h('b', {}, M.but), h('p', {}, J.objectif()), E.BUT && !(E.BUT.cache && E.BUT.cache()) ? E.bouton('Revoir l’objectif', () => E.montrerBut(), 'clair') : null));
    if (!S.notes.length) c.append(h('p', {}, 'Rien de noté pour l’instant. Les indices que tu trouves s’écrivent ici.'));
    S.notes.forEach(n => c.append(h('div', { class: 'note' }, h('b', {}, n.titre), h('div', { html: n.html }))));
    fenetre(M.carnet, `${M.partie} ${S.mission} · ${S.equipe}`, c);
  }
  E.carnet = carnet;

  /* ---------- Bilan ---------- */
  E.gagner = function () {
    S.fini = true; garder(); clearInterval(tic);
    /* Comptes des familles : seulement sur le site hébergé (serveur/www/js/comptes-escape.js) */
    const aides = Object.values(S.aides);
    if (MJ.Comptes) MJ.Comptes.escapeFini({ id: location.pathname.split('/').slice(-2)[0], reste: S.reste, err: Object.values(S.erreurs).reduce((a, b) => a + b, 0), pou: aides.filter(n => n >= 2).length, sol: aides.filter(n => n >= 3).length });
    bilan();
  };
  function bilan() {
    clearInterval(tic); document.body.className = 'esc accueil'; if (E.finMusique) E.finMusique(); ambiance();
    const err = Object.values(S.erreurs).reduce((a, b) => a + b, 0), sol = Object.values(S.aides).filter(n => n >= 3).length, pou = Object.values(S.aides).filter(n => n >= 2).length;
    const rang = J.rangs.find(r => r.si({ reste: S.reste, err, sol, pou }));
    const lignes = J.chapitres.map(c => {
      const es = J.enigmes.filter(e => e.ch === c.num), pts = es.reduce((t, e) => t + (S.erreurs[e.id] || 0) + Math.max(0, (S.aides[e.id] || 0) - 1) * 2, 0);
      const [avis, cl] = pts <= 2 ? ['Solide', 'vert'] : pts <= 6 ? ['À consolider', 'jaune'] : ['À revoir', 'rouge'];
      return h('li', {}, h('span', {}, c.titre), h('b', { class: cl }, avis), h('a', { href: c.lien }, 'S’entraîner'));
    });
    racine.replaceChildren(E.typo(h('div', { class: 'accueil-page' }, h('div', { class: 'accueil-decor', html: J.affiche(true) }),
      h('div', { class: 'accueil-carte bilan' }, h('p', { class: 'sur' }, `${M.partie} ${S.mission} ${M.fin}`), h('h1', {}, rang.nom), h('p', {}, h('b', {}, S.equipe), ` : ${rang.mot}`),
        h('dl', {}, ...[['Temps de jeu', duree(S.joue)], [M.reserve, S.reste > 0 ? chrono(S.reste) : M.apres], ['Erreurs', err], ['Coups de pouce', pou], ['Solutions', sol], ...(J.lignes ? J.lignes(S) : [])].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, String(b))))),
        h('ul', { class: 'chapitres' }, lignes),
        h('div', { class: 'rangee' }, E.bouton('Rejouer avec d’autres codes', () => { try { localStorage.removeItem(cle()); } catch {} accueil(); }), h('a', { class: 'btn clair', href: J.retour }, 'Retour aux chapitres'))))));
  }

  /* ---------- Fiche du professeur : ?prof ---------- */
  function ficheProf() {
    document.body.className = 'esc prof';
    const num = h('input', { type: 'text', inputmode: 'numeric', maxlength: 4, value: '1000', 'aria-label': M.numero }), liste = h('div');
    const voir = () => { if (!/^\d{4}$/.test(num.value)) return; const d = tirer(Number(num.value)); liste.replaceChildren(E.typo(h('ol', {}, J.enigmes.map(e => h('li', {}, h('b', {}, e.titre), ` · ${e.partie}`, h('div', { html: e.solution(d[e.id]) })))))); };
    num.addEventListener('input', voir);
    racine.replaceChildren(h('main', {}, h('h1', {}, `${J.titre} : fiche du professeur`), h('p', {}, 'Tape le numéro d’une équipe pour voir toutes ses solutions. Donne le même numéro à toute la classe pour une correction commune, ou un numéro par groupe.'), h('label', {}, M.numero + ' ', num), J.parcours ? h('div', { html: J.parcours }) : null, liste)); voir();
  }
})(window.MJ);
