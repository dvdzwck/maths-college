/* Outils communs : DOM, hasard, fractions, sons, fenêtre modale. */
window.MJ = window.MJ || {};

(function (MJ) {
  const U = {};

  U.$ = (sel, root = document) => root.querySelector(sel);
  U.h = function (tag, attrs = {}, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      n.append(c instanceof Node ? c : document.createTextNode(c));
    }
    return n;
  };
  U.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Hasard */
  U.rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  U.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  U.shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* Arithmétique */
  U.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  U.reduce = (n, d) => { const g = U.gcd(n, d) || 1; return [n / g, d / g]; };
  /* Écriture française d'un décimal : 2.5 -> "2,5" */
  U.dec = x => {
    const r = Math.round(x * 1e6) / 1e6;
    return String(r).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };
  /* Code HTML d'une fraction écrite à la verticale */
  U.frac = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;

  /* Disque partagé en d parts dont k coloriées (comme \disque du cours) */
  U.disque = (d, k, opts = {}) => {
    const r = 40, cx = 50, cy = 50, fill = opts.fill || '#f4a340', stroke = opts.stroke || '#3b2a1a';
    let s = `<svg viewBox="0 0 100 100" class="disque" aria-label="${k} parts sur ${d}">`;
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${opts.bg || '#fff8e6'}"/>`;
    for (let i = 0; i < k; i++) {
      const a1 = (-90 + i * 360 / d) * Math.PI / 180, a2 = (-90 + (i + 1) * 360 / d) * Math.PI / 180;
      const large = 360 / d > 180 ? 1 : 0;
      if (d === 1) { s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`; continue; }
      s += `<path d="M${cx},${cy} L${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} A${r},${r} 0 ${large} 1 ${cx + r * Math.cos(a2)},${cy + r * Math.sin(a2)} Z" fill="${fill}"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${stroke}" stroke-width="3"/>`;
    if (d > 1) for (let i = 0; i < d; i++) {
      const a = (-90 + i * 360 / d) * Math.PI / 180;
      s += `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(a)}" y2="${cy + r * Math.sin(a)}" stroke="${stroke}" stroke-width="2.5"/>`;
    }
    return s + '</svg>';
  };

  /* ---------- Lecture des réponses tapées par l'élève ----------
     U.lireNombre("3/4") -> { n: 3, d: 4, forme: 'fraction' }
     Formes reconnues : entier "12", décimal "0,75" ou "0.75", fraction "6/8", pourcentage "75 %",
     quotient "3 ÷ 4" ou "3:4", entier + fraction "2 + 1/3". Les unités en fin (min, €, kg, L…) sont ignorées.
     Renvoie null si la saisie n'est pas un nombre. */
  const decVersFrac = t => {
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    const [e, f = ''] = t.replace('-', '').split('.');
    const d = 10 ** f.length, n = Number(e + f) * (t.startsWith('-') ? -1 : 1);
    return [n, d];
  };
  U.lireNombre = function (brut) {
    if (brut == null) return null;
    let t = String(brut).toLowerCase().trim()
      .replace(/[−–]/g, '-').replace(/ | /g, ' ')
      .replace(/(\d) (?=\d{3}\b)/g, '$1')              // 4 500 -> 4500
      .replace(/\s+/g, '').replace(/,/g, '.')
      .replace(/[÷:]/g, '/')
      .replace(/(min(utes?)?|€|euros?|kg|g|l|litres?|mah|élèves?|eleves?|cm|m|h)$/, '');
    if (!t) return null;
    let m;
    if ((m = t.match(/^(-?[\d.]+)%$/))) {
      const f = decVersFrac(m[1]); if (!f) return null;
      const [n, d] = U.reduce(f[0], f[1] * 100); return { n, d, forme: 'pourcent' };
    }
    if ((m = t.match(/^(\d+)\+(\d+)\/(\d+)$/))) {
      const e = +m[1], a = +m[2], b = +m[3]; if (!b) return null;
      return { n: e * b + a, d: b, forme: 'mixte', brut: [e, a, b] };
    }
    if ((m = t.match(/^(-?[\d.]+)\/(-?[\d.]+)$/))) {
      const a = decVersFrac(m[1]), b = decVersFrac(m[2]); if (!a || !b || b[0] === 0) return null;
      const entiers = !m[1].includes('.') && !m[2].includes('.');
      return { n: a[0] * b[1], d: a[1] * b[0], forme: entiers ? 'fraction' : 'quotient', brut: entiers ? [+m[1], +m[2]] : null };
    }
    const f = decVersFrac(t); if (!f) return null;
    return { n: f[0], d: f[1], forme: Number.isInteger(f[0] / f[1]) ? 'entier' : 'decimal' };
  };
  U.memeValeur = (x, n, d) => x && x.n * d === n * x.d;
  /* Texte sans majuscules, accents, espaces superflus ni article final : pour comparer des mots */
  U.normTexte = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ').replace(/[^a-z0-9<>=/ ]/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- Glisser-déposer générique (souris + doigt), avec repli au toucher ----------
     U.glisser(el, { cibles: () => [elements], poser: cible => …, toucher: () => … }) */
  U.glisser = function (el, { cibles, poser, toucher }) {
    el.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      e.preventDefault();
      const r = el.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY;
      let ghost = null, survol = null;
      const sous = (x, y) => cibles().find(c => { const b = c.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; });
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) {
          ghost = el.cloneNode(true); ghost.classList.add('drag-ghost');
          ghost.style.width = r.width + 'px'; ghost.style.height = r.height + 'px';
          document.body.append(ghost); el.classList.add('drag-src');
        }
        if (!ghost) return;
        ghost.style.left = (ev.clientX - (x0 - r.left)) + 'px';
        ghost.style.top = (ev.clientY - (y0 - r.top)) + 'px';
        const c = sous(ev.clientX, ev.clientY);
        if (c !== survol) { survol && survol.classList.remove('drop-over'); survol = c; c && c.classList.add('drop-over'); }
      };
      const up = ev => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        survol && survol.classList.remove('drop-over');
        el.classList.remove('drag-src');
        if (ghost) { ghost.remove(); const c = sous(ev.clientX, ev.clientY); if (c) poser(c); }
        else toucher && toucher();
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
    el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && toucher) { e.preventDefault(); toucher(); } });
  };

  /* ---------- Sons synthétisés, volontairement doux (aucun fichier à charger) ----------
     U.notes([[fréquence, début, durée], …], { force, vers }) joue des notes rondes, proches d’un petit xylophone :
     onde pure, une pointe d’octave, aigus filtrés, attaque progressive. force : volume ; vers : fréquence où glisse la note.
     U.sound(type) joue un son du site : good, bad, pop (on pose, on choisit), flip (on glisse, on règle), win, boom. */
  let ctx = null, sortie = null, dernierFlip = -1;
  try { U.muted = localStorage.getItem('mj.muted') === '1'; } catch { U.muted = false; }
  const SONS = {
    good: [[[523, 0, .35], [659, .11, .45]], { force: .065 }],
    bad: [[[330, 0, .32], [277, .14, .45]], { force: .075 }],
    pop: [[[494, 0, .2]], { force: .055 }],
    flip: [[[370, 0, .12]], { force: .03 }],
    win: [[[392, 0, .4], [523, .15, .4], [659, .3, .45], [784, .45, .8]], { force: .055 }],
    boom: [[[150, 0, .4]], { force: .13, vers: 85 }]
  };
  U.notes = function (notes, { force = .08, vers = 0 } = {}) {
    if (U.muted) return;
    try {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        sortie = ctx.createBiquadFilter(); sortie.type = 'lowpass'; sortie.frequency.value = 1800; sortie.Q.value = .5;
        sortie.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      const t0 = ctx.currentTime + .01;
      notes.forEach(([f, debut, duree]) => [[1, 1], [2, .12]].forEach(([rang, part]) => {
        const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + debut;
        o.type = 'sine'; o.frequency.setValueAtTime(f * rang, t);
        if (vers) o.frequency.exponentialRampToValueAtTime(vers * rang, t + duree);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(force * part, t + .015);
        g.gain.setTargetAtTime(0, t + .015, duree / 5);
        o.connect(g).connect(sortie);
        o.start(t); o.stop(t + duree * 1.3 + .05);
      }));
    } catch (e) { /* son indisponible : on ignore */ }
  };
  U.sound = function (type) {
    if (type === 'flip') { // un curseur que l’on fait glisser en envoie beaucoup : pas plus d’un petit son à la fois
      const t = performance.now(); if (dernierFlip >= 0 && t - dernierFlip < 110) return; dernierFlip = t;
    }
    U.notes(...(SONS[type] || SONS.pop));
  };

  /* Chaque tour d'un jeu est une nouvelle question : js/sons.js y change de famille de sons (sans lui, rien ne se passe). */
  U.nouvelleQuestion = () => {};
  U.parQuestion = o => {
    const tour = o.tour; if (!tour || tour.parQuestion) return;
    o.tour = function (...a) { U.nouvelleQuestion(); return tour.apply(this, a); };
    o.tour.parQuestion = true;
  };

  /* Fenêtre modale simple. content : Node ou HTML ; retourne une fonction de fermeture */
  U.modal = function (content, { closable = true } = {}) {
    const m = U.$('#modal'), body = U.$('#modal-body');
    body.innerHTML = '';
    if (typeof content === 'string') body.innerHTML = content; else body.append(content);
    m.hidden = false;
    const close = () => { m.hidden = true; m.onclick = null; };
    m.onclick = e => { if (closable && e.target === m) close(); };
    return close;
  };
  U.closeModal = () => { U.$('#modal').hidden = true; };

  /* Écran de fin de partie commun à tous les jeux */
  U.endScreen = function ({ title, score, best, stars, message, onReplay, backHref }) {
    U.sound('win');
    const art = MJ.ART && MJ.ART[document.body.dataset.theme];
    const card = U.h('div', {},
      art && art.mascot ? U.h('img', { class: 'end-mascot', src: art.mascot, alt: '' }) : null,
      U.h('div', { class: 'stars', 'aria-label': `${stars} étoiles sur 3` }, '★'.repeat(stars) + '☆'.repeat(3 - stars)),
      U.h('h2', {}, title),
      U.h('p', { html: message || '' }),
      U.h('p', {}, U.h('strong', {}, `Score : ${score}`), best != null ? ` · Record : ${best}` : ''),
      U.h('div', { class: 'row' },
        U.h('button', { class: 'btn', onclick: () => { U.closeModal(); onReplay(); } }, 'Rejouer'),
        U.h('a', { class: 'btn ghost', href: backHref, onclick: () => U.closeModal() }, 'Autres jeux')
      )
    );
    U.modal(card, { closable: false });
  };

  /* Série de questions sans limite de temps, pour les jeux de réflexion (au lieu des 60 s des jeux de réflexes).
     const P = U.serie(8) ; mettre P.hudQ et P.hudT dans le HUD ; P.demarrer() au lancement ;
     à chaque nouvelle question : if (!P.suivante()) return fin(); ; dans fin() : P.stop(), P.duree(), U.etoilesSerie(justes, P.nb).
     Le temps qui monte est seulement indicatif (icône 🕒 et non ⏱ : la calculatrice du chapitre reste disponible). */
  U.SERIE = 8;
  U.serie = function (nb = U.SERIE) {
    let t0 = 0, tick = 0, n = 0;
    const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    const hudQ = U.h('span', { class: 'pill' }, `❓ 1 / ${nb}`);
    const hudT = U.h('span', { class: 'pill', title: 'Temps indicatif : pas de limite de temps' }, '🕒 0:00');
    const P = {
      nb, hudQ, hudT,
      regle: `${nb} questions, sans limite de temps : prends le temps de réfléchir ! Le chrono 🕒 est seulement indicatif.`,
      demarrer() {
        clearInterval(tick); t0 = Date.now(); n = 0;
        tick = setInterval(() => { if (!hudT.isConnected) { clearInterval(tick); return; } hudT.textContent = '🕒 ' + fmt(P.secondes()); }, 1000);
      },
      secondes: () => (t0 ? Math.round((Date.now() - t0) / 1000) : 0),
      suivante() { if (n >= nb) return false; n++; U.nouvelleQuestion(); hudQ.textContent = `❓ ${n} / ${nb}`; return true; },
      get numero() { return n; },
      derniere: () => n >= nb,
      stop() { clearInterval(tick); },
      duree() { const s = P.secondes(), m = Math.floor(s / 60); return m ? `${m} min ${String(s % 60).padStart(2, '0')} s` : `${s} s`; }
    };
    return P;
  };
  /* Étoiles d'une série : 3 si au plus une erreur, 2 si au moins 60 % de réponses justes. */
  U.etoilesSerie = (justes, nb) => (justes >= nb - 1 ? 3 : justes >= Math.ceil(nb * 0.6) ? 2 : 1);

  MJ.U = U;
})(window.MJ);
