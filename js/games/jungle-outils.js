/* Outils communs aux mini-jeux du cycle 2, écrits d'abord pour la jungle (CE1, période 1) : MJ.Jungle.
   Les images viennent de l'univers de la page (MJ.ART[thème] avec « primaire: true »).
   Pensés pour des élèves de 7-8 ans : peu de texte, lecture à voix haute, pavé de chiffres à l'écran,
   aucun chronomètre, un deuxième essai après chaque erreur, puis la correction expliquée.

   MJ.Jungle.jeu(root, { ctx, titre, regles: [html], nb, classe, avant, tour(api) })
     ctx  : l'objet reçu par le jeu ({ scoreId, backHref, … }) ; avant : élément placé à gauche de l'en-tête.
     api  : { n (numéro du tour, dès 1), nb, stage, consigne(html), essai(ok, options), plus(ms, fn), vivant() }
     api.essai(ok, { indice, explique, corrige, essais }) → 'juste' | 'encore' | 'fini'
       faux et il reste un essai : affiche « indice » et invite à rejouer (cadre du jeu qui clignote) ; faux au dernier essai : appelle corrige() et affiche « explique ».
       Bonne réponse : le tour suivant arrive tout seul, une fois le message lisible, l'animation et la voix finies
       (toucher le message passe tout de suite à la suite). Correction après une erreur : bouton « Continuer ». */
(function (MJ) {
  const { h, sound, endScreen } = MJ.U;
  const J = {};
  const art = () => { const a = MJ.ART[document.body.dataset.theme]; return a && a.primaire ? a : MJ.ART.jungle; };
  const img = nom => art().image(nom);
  J.img = (nom, attrs = {}) => h('img', { src: img(nom), alt: '', draggable: 'false', ...attrs });
  J.src = img;

  /* ---------- Lecture à voix haute, avec la voix enregistrée (jungle-sons.js) ----------
     Ce qui est lu vient du texte affiché. data-dire="…" remplace ce qui est lu, data-dire="" ne se lit pas.
     Toute phrase nouvelle doit être enregistrée : voir outils/voix.py. */
  J.peutLire = MJ.Sons.peutParler;
  const enTexte = src => {
    const d = document.createElement('div');
    if (src instanceof Node) d.append(src.cloneNode(true)); else d.innerHTML = src;
    d.querySelectorAll('svg, img, .jg-lire, .c-tag').forEach(n => { n.replaceWith(n.dataset && n.dataset.dire ? ` ${n.dataset.dire} ` : ' '); });
    d.querySelectorAll('[data-dire]').forEach(n => { n.textContent = n.dataset.dire; });
    d.querySelectorAll('p, br, li, tr, h3, div, .jg-sommes span').forEach(n => n.after(document.createTextNode('. ')));
    return d.textContent
      .replace(/(\d)\u00a0(?=\d{3})/g, '$1').replace(/\s*×\s*/g, ' fois ').replace(/\s*<\s*/g, ' est plus petit que ').replace(/\s*>\s*/g, ' est plus grand que ')
      .replace(/▢\s*€/g, 'combien d’euros').replace(/▢(?=\s+unité)/g, 'combien d’').replace(/▢(?=\s+(?!et\s)\p{Ll}{2})/gu, 'combien de').replace(/▢/g, 'combien') // ▢ : case à remplir
      .replace(/([=+−]\s*)…|…(?=\s*[=+−])|\?(?=\s*[=+−])/g, '$1 combien ').replace(/\s*…/g, ', ').replace(/(\d)\s*[−–-]\s*(?=\d)/g, '$1 moins ').replace(/−/g, ' moins ').replace(/\+/g, ' plus ').replace(/=/g, ' égale ')
      .replace(/→/g, ', ').replace(/[«»]/g, ' ').replace(/\s+/g, ' ').replace(/d’ unité/g, 'd’unité').replace(/combien de (?=[aeiouéêèàœ])/g, 'combien d’').replace(/(\s*\.)+/g, '.').replace(/([?!:,])\./g, '$1').trim();
  };
  J.enTexte = enTexte;
  J.taire = MJ.Sons.taire;
  J.lire = src => MJ.Sons.parler(enTexte(src));

  /* ---------- Hasard à nombre limité de tirages ----------
     Les phrases lues contiennent les nombres tirés au sort : pour pouvoir toutes les enregistrer, chaque tirage
     choisit une variante parmi « nb », et la même variante redonne toujours les mêmes nombres. */
  J.variante = nb => Math.floor(Math.random() * nb);
  /* Un jeu annonce ici les phrases qui dépendent des gestes de l'élève : outils/phrases.js les relève pour les enregistrer. */
  J.prevoir = () => {};
  /* La clé de tirage d'un jeu fixe ses nombres, donc ses phrases enregistrées. Les jeux « ab- » gardent leur ancien nom « ru- ». */
  J.cle = (classe, n) => `${classe.replace(/^ab-/, 'ru-')}/${n}`;
  J.tirer = (cle, nb, fn) => {
    let g = 2166136261; for (const c of `${cle}/${J.variante(nb)}`) g = Math.imul(g ^ c.charCodeAt(0), 16777619);
    const vrai = Math.random;
    Math.random = () => { g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    try { return fn(); } finally { Math.random = vrai; }
  };

  const HP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  J.boutonLire = source => J.peutLire ? h('button', { class: 'jg-lire', type: 'button', 'aria-label': 'Écouter', title: 'Écouter', html: HP, onclick: () => J.lire(source()) }) : null;
  /* Dans le carnet de cours (HTML en texte) : MJ.Jungle.lireHtml ajoute un bouton qui lit le bloc où il se trouve. */
  J.lireHtml = J.peutLire ? `<button class="jg-lire" type="button" data-lire="bloc" aria-label="Écouter" title="Écouter">${HP}</button>` : '';
  document.addEventListener('click', e => { const b = e.target.closest('[data-lire="bloc"]'); if (b) J.lire(b.closest('.c-bloc') || b.parentNode); });
  window.addEventListener('hashchange', J.taire);

  /* ---------- Moteur commun d'une partie ---------- */
  J.jeu = function (root, o) {
    const { ctx } = o;
    let minuteurs = [], enAttente = 0, alive = true, nettoyer = []; // enAttente : animations du jeu pas encore finies
    const oublier = () => { minuteurs.forEach(clearTimeout); minuteurs = []; enAttente = 0; };
    const stop = () => { oublier(); nettoyer.forEach(f => f()); nettoyer = []; J.taire(); };

    function start() {
      stop();
      const nb = o.nb || 6;
      let n = 0, score = 0, parfaits = 0, rates = 0, termine = false;
      const pas = Array.from({ length: nb }, () => h('i'));
      const piste = h('div', { class: 'jg-piste-score', role: 'img', 'aria-label': `Manche 1 sur ${nb}` }, pas, J.img(art().prix || 'diamant'));
      const hudS = h('span', { class: 'pill' }, 'Score : 0');
      const texte = h('div', { class: 'jg-consigne-txt', 'aria-live': 'polite' });
      const barre = h('div', { class: 'jg-consigne' }, J.img(art().tete || 'zoe', { class: 'jg-tete' }), texte, J.boutonLire(() => texte));
      const stage = h('div', { class: 'stage jg-stage ' + (o.classe || '') });
      const retour = h('div', { class: 'jg-retour', 'aria-live': 'polite' });
      root.innerHTML = '';
      root.append(h('div', { class: 'jg-jeu' }, h('div', { class: 'jg-haut' }, o.avant || null, piste, hudS), barre, stage, retour));

      const api = {
        nb, stage,
        get n() { return n; },
        vivant: () => alive && stage.isConnected,
        consigne(html) { texte.innerHTML = html.replace(/ ([€?!:;])(?![^<]*>)/g, '\u00a0$1'); },
        plus(ms, fn) { enAttente++; minuteurs.push(setTimeout(() => { enAttente--; if (api.vivant()) fn(); }, ms)); },
        quandFini(fn) { nettoyer.push(fn); },
        dire(html, ton = 'info') {
          stage.classList.remove('jg-rejoue');
          if (ton === 'encore') { html += ' <strong class="jg-encore">Essaie encore une fois.</strong>'; void stage.offsetWidth; stage.classList.add('jg-rejoue'); }
          retour.className = 'jg-retour ' + ton; retour.innerHTML = ''; retour.append(h('div', { class: 'jg-retour-txt', html }));
        },
        essai(ok, { indice = '', explique = '', corrige, essais = 2, bravo } = {}) {
          if (termine) return 'fini';
          if (ok) {
            const gain = rates === 0 ? 10 : 5;
            if (!rates) parfaits++;
            score += gain; hudS.textContent = `Score : ${score}`; sound('good');
            conclure(`<strong>${bravo || (rates ? 'Oui, c’est ça !' : MJ.U.pick(['Bravo !', 'Super !', 'Bien joué !', 'Excellent !']))}</strong> ${explique}`, 'bien', rates ? 'orange' : 'vert');
            return 'juste';
          }
          rates++; sound('bad');
          if (rates < essais) { api.dire(`<strong>Pas encore.</strong> ${indice}`, 'encore'); const t = retour.firstChild; retour.append(J.boutonLire(() => t) || ''); return 'encore'; }
          if (corrige) corrige();
          conclure(`<strong>Voici la réponse.</strong> ${explique}`, 'mal', 'gris');
          return 'fini';
        }
      };

      function conclure(html, ton, couleur) {
        termine = true;
        pas[n - 1].className = couleur;
        api.dire(html, ton);
        const txt = retour.firstChild;
        retour.append(J.boutonLire(() => txt) || '');
        if (ton === 'bien') enchainer(txt);
        else {
          const btn = h('button', { class: 'btn jg-continuer', onclick: suivant }, n < nb ? 'Continuer' : 'Voir mon score');
          retour.append(btn);
          btn.focus({ preventScroll: true });
        }
        api.plus(60, () => { const r = retour.getBoundingClientRect(); if (r.bottom > innerHeight) retour.scrollIntoView({ block: 'end', behavior: 'smooth' }); });
      }

      /* Passe seul à la suite : environ 2 s pour un message court, jusqu'à 7 s pour une longue explication. */
      function enchainer(txt) {
        const mots = (txt.textContent.match(/\p{L}{2,}/gu) || []).length, duree = Math.min(7000, 1700 + 330 * mots);
        retour.append(h('i', { class: 'jg-suite', style: `animation-duration:${duree}ms` }));
        txt.onclick = suivant;
        const attendre = ms => minuteurs.push(setTimeout(() => {
          if (!api.vivant()) return;
          if (enAttente || MJ.Sons.parle() || document.hidden || document.querySelector('.carnet')) attendre(700); else suivant();
        }, ms));
        attendre(duree);
      }

      function suivant() {
        oublier(); J.taire(); nettoyer.forEach(f => f()); nettoyer = [];
        if (n >= nb) return fin();
        n++; rates = 0; termine = false;
        pas[n - 1].className = 'ici';
        piste.setAttribute('aria-label', `Manche ${n} sur ${nb}`);
        retour.className = 'jg-retour'; retour.innerHTML = '';
        stage.innerHTML = '';
        J.tirer(J.cle(o.classe, n), o.variantes || 8, () => o.tour(api));
        const haut = root.getBoundingClientRect().top; if (n > 1 && haut < 0) root.scrollIntoView({ block: 'start' });
      }

      function fin() {
        const best = MJ.Store.record(ctx.scoreId, score);
        endScreen({
          title: (art().fin || ['Trésor trouvé !', 'Expédition terminée !'])[parfaits === nb ? 0 : 1],
          message: `<strong>${parfaits} sur ${nb}</strong> du premier coup.`,
          score, best, stars: parfaits >= nb - 1 ? 3 : parfaits >= nb * .5 ? 2 : 1, onReplay: start, backHref: ctx.backHref
        });
      }

      const regles = h('div', {}, (o.regles || []).map(r => h('p', { html: r })));
      const intro = h('div', { class: 'jg-intro' }, h('div', { class: 'jg-intro-carte' },
        h('img', { src: art().img.guide, alt: '', class: 'jg-intro-perso' }),
        h('div', {}, h('div', { class: 'jg-intro-txt' }, regles, J.boutonLire(() => regles)),
          h('button', { class: 'btn', onclick: () => { intro.remove(); barre.hidden = false; suivant(); } }, 'C’est parti !'))));
      barre.hidden = true;
      stage.append(intro);
    }
    start();
    return () => { alive = false; stop(); };
  };

  /* ---------- Cases à remplir et pavé de chiffres ----------
     J.trous(html) remplace {0}, {1}… par des cases.
     J.clavier(api, cases, { valider(valeurs), texteOk }) renvoie l'élément du pavé ; le clavier de l'ordinateur marche aussi.
     Valider avec une case vide passe à cette case. Les cases ont : case.valeur, J.ecrire(case, texte). */
  J.trous = html => html.replace(/\{(\d)\}/g, (_, i) => `<button type="button" class="jg-trou" data-i="${i}" data-dire="▢" aria-label="Case ${+i + 1}"></button>`);
  J.cases = racine => [...racine.querySelectorAll('.jg-trou')].sort((a, b) => a.dataset.i - b.dataset.i);
  J.ecrire = (c, v) => { c.valeur = v; c.textContent = v; c.classList.toggle('plein', v !== ''); };
  J.marquer = (cases, bons) => cases.forEach((c, i) => { c.classList.toggle('ok', !!bons[i]); c.classList.toggle('ko', !bons[i]); });
  J.corriger = (cases, vals) => cases.forEach((c, i) => { if (!c.classList.contains('ok')) { J.ecrire(c, String(vals[i])); c.classList.remove('ko'); c.classList.add('corrige'); } });
  J.clavier = function (api, cases, { valider, max = 3, avance = false }) {
    let actif = null, bloque = false;
    cases.forEach(c => { c.valeur = c.valeur || ''; c.addEventListener('click', () => activer(c)); });
    const activer = c => { if (bloque) return; cases.forEach(x => x.classList.toggle('actif', x === c)); actif = c; };
    const chiffre = d => {
      if (bloque || !actif) return;
      const neuf = actif.classList.contains('ko');
      cases.forEach(c => c.classList.remove('ko', 'ok'));
      const lim = +actif.dataset.max || max, v = neuf ? '' : actif.valeur;
      J.ecrire(actif, v.length >= lim ? (lim === 1 ? d : v) : (v === '0' && !('zeros' in actif.dataset) ? d : v + d)); // data-zeros : « 05 » est permis (centimes)
      sound('pop');
      if (avance && actif.valeur.length >= lim) { const s = cases[cases.indexOf(actif) + 1]; if (s && !s.valeur) activer(s); }
    };
    const effacer = () => { if (bloque || !actif) return; actif.classList.remove('ko', 'ok'); J.ecrire(actif, actif.valeur.slice(0, -1)); };
    const ok = () => {
      if (bloque) return;
      const vide = cases.find(c => !c.valeur && !('facultatif' in c.dataset));
      if (vide) { activer(vide); vide.classList.remove('jg-appel'); void vide.offsetWidth; vide.classList.add('jg-appel'); return; }
      const r = valider(cases.map(c => c.valeur));
      if (r === 'juste' || r === 'fini') fermer();
    };
    const fermer = () => { bloque = true; pave.classList.add('off'); cases.forEach(c => { c.classList.remove('actif'); c.disabled = true; }); document.removeEventListener('keydown', touche); };
    const touche = e => {
      if (!document.getElementById('modal').hidden || document.querySelector('.carnet')) return;
      if (/^[0-9]$/.test(e.key)) chiffre(e.key);
      else if (e.key === 'Backspace') { e.preventDefault(); effacer(); }
      else if (e.key === 'Enter' && !(e.target.closest && e.target.closest('button:not(.jg-trou):not(.jg-touche), a'))) { e.preventDefault(); ok(); }
    };
    document.addEventListener('keydown', touche);
    api.quandFini(() => document.removeEventListener('keydown', touche));
    const t = (lab, fn, cl = '', aria) => h('button', { type: 'button', class: 'jg-touche ' + cl, onclick: fn, 'aria-label': aria || null }, lab);
    const pave = h('div', { class: 'jg-pave' },
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => t(String(d), () => chiffre(String(d)))),
      t('⌫', effacer, 'gomme', 'Effacer'), t('0', () => chiffre('0')), t('OK', ok, 'ok', 'Valider'));
    pave.fermer = fermer;
    activer(cases[0]);
    return pave;
  };
  /* Une seule réponse numérique : raccourci */
  J.reponse = (api, racine, attendu, opts) => {
    const c = J.cases(racine);
    const att = [].concat(attendu);
    return J.clavier(api, c, { ...opts, valider(v) {
      const bons = v.map((x, i) => Number(x) === att[i]);
      J.marquer(c, bons);
      return api.essai(bons.every(Boolean), { corrige: () => J.corriger(c, att), ...(typeof opts.retour === 'function' ? opts.retour(v.map(Number)) : opts.retour) });
    } });
  };

  /* Boutons de réponse : liste [{ html, ok, valeur }] ; auChoix(option, bouton) renvoie le statut de api.essai */
  J.choix = function (options, auChoix, classe = '') {
    const zone = h('div', { class: 'jg-choix ' + classe });
    options.forEach(op => {
      const b = h('button', { type: 'button', class: 'jg-carte', html: op.html });
      b.addEventListener('click', () => {
        if (zone.classList.contains('off')) return;
        const r = auChoix(op, b);
        if (r === 'encore') { b.classList.add('ko'); b.disabled = true; return; }
        zone.classList.add('off');
        [...zone.children].forEach((x, i) => { x.disabled = true; if (options[i].ok) x.classList.add('ok'); else if (x === b) x.classList.add('ko'); });
      });
      zone.append(b);
    });
    return zone;
  };

  /* ---------- Matériel de numération, mêmes couleurs que les cours : unités bleues, dizaines orange, centaines vertes ---------- */
  const T = 10;
  const grille = (l, c, col) => {
    let s = `<svg class="jg-mat" viewBox="-1 -1 ${l * T + 2} ${c * T + 2}" width="${l * T + 2}" height="${c * T + 2}" aria-hidden="true"><rect width="${l * T}" height="${c * T}" fill="${col}"/><path d="`;
    for (let i = 1; i < l; i++) s += `M${i * T} 0V${c * T}`;
    for (let i = 1; i < c; i++) s += `M0 ${i * T}H${l * T}`;
    return s + `" stroke="#fff" stroke-opacity=".75"/><rect width="${l * T}" height="${c * T}" fill="none" stroke="#3b2a1a" stroke-width="1.6"/></svg>`;
  };
  J.PLAQUE = grille(10, 10, '#2f9e57'); J.BARRE = grille(1, 10, '#ea6a2a'); J.CUBE = grille(1, 1, '#2b80d8');
  J.materiel = (c, d, u) => `<span class="jg-materiel" role="img" aria-label="Des plaques, des barres et des cubes" data-dire="">${
    c ? `<span class="jg-m-c">${J.PLAQUE.repeat(c)}</span>` : ''}${d ? `<span class="jg-m-d">${J.BARRE.repeat(d)}</span>` : ''}${u ? `<span class="jg-m-u">${J.CUBE.repeat(u)}</span>` : ''}</span>`;
  J.U = t => `<b class="jg-u">${t}</b>`; J.D = t => `<b class="jg-d">${t}</b>`; J.C = t => `<b class="jg-c">${t}</b>`;
  const s = n => (n > 1 ? 's' : '');
  J.enU = n => J.U(`${n} unité${s(n)}`); J.enD = n => J.D(`${n} dizaine${s(n)}`); J.enC = n => J.C(`${n} centaine${s(n)}`);
  J.dec = N => [Math.floor(N / 100), Math.floor(N / 10) % 10, N % 10];
  J.s = s;

  /* ---------- Addition en colonnes ----------
     J.addition(nombres, { retenues, resultat, colonnes }) → HTML. resultat[i] et retenues[i] : chiffre, '' ou un trou « {n} ». */
  J.retenues = (nombres, L = 3) => { // retenue reçue par chaque colonne, de gauche à droite
    const r = Array(L).fill(0); let c = 0;
    for (let k = L - 1; k >= 0; k--) { r[k] = c; const p = 10 ** (L - 1 - k); c = Math.floor((nombres.reduce((t, n) => t + Math.floor(n / p) % 10, 0) + c) / 10); }
    return r;
  };
  J.chiffres = (n, L) => String(n).padStart(L, ' ').split('');
  J.addition = (nombres, { retenues = [], resultat = [], colonnes, chiffres } = {}) => {
    const L = colonnes || String(nombres.reduce((a, b) => a + b, 0)).length, noms = ['c', 'd', 'u'].slice(3 - L);
    const lignes = chiffres || nombres.map(n => J.chiffres(n, L));
    return `<table class="jg-add" data-dire=""><thead><tr><th></th>${noms.map(x => `<th class="jg-col-${x}">${x}</th>`).join('')}</tr></thead><tbody>
      <tr class="jg-ret"><td></td>${noms.map((x, i) => `<td data-col="${i}">${retenues[i] ?? ''}</td>`).join('')}</tr>
      ${lignes.map((l, k) => `<tr><td class="jg-signe">${k === lignes.length - 1 ? '+' : ''}</td>${l.map((c, i) => `<td data-col="${i}">${c}</td>`).join('')}</tr>`).join('')}
      <tr class="jg-res"><td></td>${noms.map((x, i) => `<td data-col="${i}">${resultat[i] ?? ''}</td>`).join('')}</tr></tbody></table>`;
  };

  /* ---------- Schéma en barre (rouge : le tout ; bleu et orange : les parties) ---------- */
  J.barre = (tout, p1, p2, part = 50) => `<div class="jg-barre" role="img" aria-label="Schéma en barre" data-dire=""><div class="tout">${tout}</div><div class="bas"><div class="p1" style="width:${part}%">${p1}</div><div class="p2">${p2}</div></div></div>`;

  /* ---------- Boîte de 10 : a jetons orange puis b jetons bleus ---------- */
  J.boite10 = (a, b = 0) => `<span class="jg-boite" role="img" aria-label="Boîte de 10 cases" data-dire="">${Array.from({ length: 10 }, (_, i) => `<i class="${i < a ? 'a' : i < a + b ? 'b' : ''}"></i>`).join('')}</span>`;

  /* ---------- Application directe : une série de questions sur une partie du cours ----------
     content.exos[partie]() → [{ consigne, html, rep: [nombres], fig?, choix?: [textes], bon?: index, max?: chiffres par case, indice?, pourquoi }]
     Avec « choix », l'élève touche une étiquette ; sinon il remplit les cases {0}, {1}… au pavé. */
  function appli(root, ctx) {
    const { content, game, chapitre } = ctx;
    let questions = [];
    const avant = h('button', { class: 'btn ghost small', onclick: () => MJ.Carnet.open(chapitre, game.partie) }, 'Revoir le cours');
    return J.jeu(root, {
      ctx, avant, nb: 6, classe: 'jg-appli-stage',
      regles: ['Réponds aux 6 questions.', 'Si tu ne sais plus, touche « Revoir le cours ».'],
      tour(api) {
        if (api.n === 1) questions = J.tirer(`${ctx.scoreId}`, 10, content.exos[game.partie]);
        const q = questions[api.n - 1];
        api.consigne(q.consigne);
        const corps = h('div', { class: 'jg-question' + (q.gauche ? ' gauche' : ''), html: (q.fig ? `<div class="jg-fig">${q.fig}</div>` : '') + `<div class="jg-ligne">${J.trous(q.html || '')}</div>` });
        const lire = J.boutonLire(() => corps.querySelector('.jg-ligne'));
        if (lire && /\p{L}{3}/u.test((q.html || '').replace(/<[^>]*>/g, ''))) corps.append(lire);
        api.stage.append(h('div', { class: 'jg-duo' + (q.fig || q.html ? '' : ' jg-seul') }, corps, q.choix
          ? J.choix(q.choix.map((t, i) => ({ html: t, ok: i === q.bon })), op => api.essai(op.ok, { indice: q.indice, explique: q.pourquoi }))
          : J.reponse(api, corps, q.rep, { max: q.max, retour: { indice: q.indice, explique: q.pourquoi } })));
      }
    });
  }

  J.CONTENU = (id, contenu) => { MJ.CONTENT = MJ.CONTENT || {}; MJ.CONTENT[id] = contenu; };
  MJ.Jungle = J;
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jg-appli'] = appli;
})(window.MJ);
