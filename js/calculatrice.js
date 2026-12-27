/* Calculatrice scientifique (niveau collège).
   Bouton flottant en bas à droite qui ouvre un panneau : + − × ÷, parenthèses, carré, puissance,
   racine carrée, sin/cos/tan en degrés et leurs inverses, π, ×10ⁿ, mémoire Ans.
   Les calculs avec des fractions restent exacts (1 ÷ 3 + 1 ÷ 6 = 1/2) ; la touche S⇔D passe
   de la fraction à l'écriture décimale, comme sur la ClassWiz.

   Touche DÉCOMP (comme FACT sur la ClassWiz) : décompose le résultat entier en produit de facteurs premiers
   (360 → 2³ × 3² × 5). Elle n'apparaît que sur les chapitres marqués « calculatrice: { decomp: true } ».

   Activation : chapitre avec « calculatrice: true » (ou « calculatrice: { decomp: true } ») dans js/data.js.
   Sur la page d'un jeu, elle disparaît dès que le jeu affiche un chrono (⏱), pour ne pas aider
   pendant les jeux de calcul mental chronométrés. Un jeu peut forcer son choix avec
   « calculatrice: true » ou « calculatrice: false ».

   MJ.Calc.set({ actif, jeu }) est appelé par le routeur (js/app.js) à chaque page. */
(function (MJ) {
  const { h } = MJ.U;
  const CLASSWIZ = 'https://classwiz-emulator.casio.com/WebApp/cw/index.html?model=FY506';
  const MAXI = 1e15;

  /* ---------- Nombres : fraction exacte { n, d } ou décimal approché { x } ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const Q = (n, d = 1) => {
    if (d === 0) throw new Error('Division par 0');
    if (!Number.isInteger(n) || !Number.isInteger(d) || Math.abs(n) > MAXI || Math.abs(d) > MAXI) return { x: n / d };
    const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1;
    return { n: s * n / g, d: s * d / g };
  };
  const X = x => { if (!isFinite(x)) throw new Error('Erreur de calcul'); return { x }; };
  const exact = v => v.n !== undefined;
  const val = v => exact(v) ? v.n / v.d : v.x;
  const ops = {
    '+': (a, b) => exact(a) && exact(b) ? Q(a.n * b.d + b.n * a.d, a.d * b.d) : X(val(a) + val(b)),
    '-': (a, b) => exact(a) && exact(b) ? Q(a.n * b.d - b.n * a.d, a.d * b.d) : X(val(a) - val(b)),
    '*': (a, b) => exact(a) && exact(b) ? Q(a.n * b.n, a.d * b.d) : X(val(a) * val(b)),
    '/': (a, b) => {
      if (val(b) === 0) throw new Error('Division par 0');
      return exact(a) && exact(b) ? Q(a.n * b.d, a.d * b.n) : X(val(a) / val(b));
    },
    '^': (a, b) => {
      if (exact(a) && exact(b) && b.d === 1 && Math.abs(b.n) <= 64) {
        const p = Math.abs(b.n);
        if (a.n === 0 && b.n < 0) throw new Error('Division par 0');
        const r = Q(a.n ** p, a.d ** p);
        return b.n < 0 ? ops['/'](Q(1), r) : r;
      }
      return X(Math.pow(val(a), val(b)));
    }
  };
  const racineEntiere = n => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; };
  const RAD = Math.PI / 180;
  /* Arrondi des valeurs trigonométriques pour retrouver sin 30° = 0,5 exactement */
  const net = x => { const r = Math.round(x * 1e12) / 1e12; return Math.abs(r - x) < 1e-13 ? r : x; };
  const versExact = x => {
    const r = net(x);
    if (Number.isInteger(r)) return Q(r);
    if (Number.isInteger(r * 2)) return Q(r * 2, 2);
    return X(x);
  };
  const fonctions = {
    sqrt: v => {
      if (val(v) < 0) throw new Error('Racine d’un nombre négatif');
      if (exact(v)) { const a = racineEntiere(v.n), b = racineEntiere(v.d); if (a !== null && b !== null) return Q(a, b); }
      return X(Math.sqrt(val(v)));
    },
    sin: v => versExact(Math.sin(val(v) * RAD)),
    cos: v => versExact(Math.cos(val(v) * RAD)),
    tan: v => {
      const a = ((val(v) % 180) + 180) % 180;
      if (Math.abs(a - 90) < 1e-12) throw new Error('tan 90° n’existe pas');
      return versExact(Math.tan(val(v) * RAD));
    },
    asin: v => { if (Math.abs(val(v)) > 1) throw new Error('sin⁻¹ : nombre entre −1 et 1'); return versExact(Math.asin(val(v)) / RAD); },
    acos: v => { if (Math.abs(val(v)) > 1) throw new Error('cos⁻¹ : nombre entre −1 et 1'); return versExact(Math.acos(val(v)) / RAD); },
    atan: v => versExact(Math.atan(val(v)) / RAD)
  };

  /* ---------- Touches : chaque touche ajoute un jeton à l'expression ---------- */
  const T = {
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
    ',': ',', '+': '+', '-': '−', '*': '×', '/': '÷', '(': '(', ')': ')',
    'sq': '²', 'pow': '^(', 'sqrt': '√(', 'pi': 'π', 'ans': 'Ans', 'e10': '×10^(',
    'sin': 'sin(', 'cos': 'cos(', 'tan': 'tan(', 'asin': 'sin⁻¹(', 'acos': 'cos⁻¹(', 'atan': 'tan⁻¹(', 'cube': '³'
  };

  /* ---------- Analyse de l'expression (descente récursive) ---------- */
  function lexer(jetons) {
    const out = [];
    for (const j of jetons) {
      if (/^[0-9]$/.test(j) || j === ',') {
        const p = out[out.length - 1];
        if (p && p.t === 'num') { p.v += j; continue; }
        out.push({ t: 'num', v: j });
      } else if (j === '×10^(') { out.push({ t: 'op', v: '*' }, { t: 'num', v: '10' }, { t: 'op', v: '^' }, { t: '(' }); }
      else if (j === '^(') out.push({ t: 'op', v: '^' }, { t: '(' });
      else if (j === '²') out.push({ t: 'sq', v: 2 });
      else if (j === '³') out.push({ t: 'sq', v: 3 });
      else if (j === 'π') out.push({ t: 'pi' });
      else if (j === 'Ans') out.push({ t: 'ans' });
      else if (j === '(' || j === ')') out.push({ t: j });
      else if (j.endsWith('(')) {
        const f = { 'sin(': 'sin', 'cos(': 'cos', 'tan(': 'tan', 'sin⁻¹(': 'asin', 'cos⁻¹(': 'acos', 'tan⁻¹(': 'atan', '√(': 'sqrt' }[j];
        out.push({ t: 'fn', v: f }, { t: '(' });
      } else out.push({ t: 'op', v: { '+': '+', '−': '-', '×': '*', '÷': '/' }[j] });
    }
    return out;
  }

  function evaluer(jetons, ans) {
    const tk = lexer(jetons);
    if (!tk.length) throw new Error('Rien à calculer');
    let i = 0;
    const peek = () => tk[i], next = () => tk[i++];
    const debutFacteur = t => t && (t.t === 'num' || t.t === 'pi' || t.t === 'ans' || t.t === 'fn' || t.t === '(');
    /* somme := produit (('+'|'-') produit)* */
    function somme() {
      let v = produit();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) { const o = next().v; v = ops[o](v, produit()); }
      return v;
    }
    /* produit := signe (('×'|'÷') signe | facteur collé, ex. 2π ou 3(4+1))* */
    function produit() {
      let v = signe();
      for (;;) {
        const t = peek();
        if (t && t.t === 'op' && (t.v === '*' || t.v === '/')) { next(); v = ops[t.v](v, signe()); }
        else if (debutFacteur(t)) v = ops['*'](v, puissance());
        else return v;
      }
    }
    function signe() {
      const t = peek();
      if (t && t.t === 'op' && (t.v === '-' || t.v === '+')) { next(); const v = signe(); return t.v === '-' ? ops['*'](Q(-1), v) : v; }
      return puissance();
    }
    /* puissance := atome ('²' | '³')* ('^' signe)? ; −3² = −9 comme sur la calculatrice */
    function puissance() {
      let v = atome();
      for (;;) {
        const t = peek();
        if (t && t.t === 'sq') { next(); v = ops['^'](v, Q(t.v)); }
        else if (t && t.t === 'op' && t.v === '^') { next(); v = ops['^'](v, signe()); }
        else return v;
      }
    }
    function atome() {
      const t = next();
      if (!t) throw new Error('Calcul incomplet');
      if (t.t === 'num') {
        const s = t.v.replace(',', '.');
        if ((t.v.match(/,/g) || []).length > 1 || s === '.') throw new Error('Nombre mal écrit');
        const [e, f = ''] = s.split('.');
        return Q(Number((e || '0') + f), 10 ** f.length);
      }
      if (t.t === 'pi') return X(Math.PI);
      if (t.t === 'ans') return ans;
      if (t.t === '(') {
        const v = somme();
        if (peek() && peek().t === ')') next();
        else if (peek()) throw new Error('Parenthèse attendue');
        return v;
      }
      if (t.t === 'fn') return fonctions[t.v](atome());
      throw new Error('Calcul mal écrit');
    }
    const v = somme();
    if (i < tk.length) throw new Error(tk[i].t === ')' ? 'Parenthèse en trop' : 'Calcul mal écrit');
    return v;
  }

  /* ---------- Affichage des nombres à la française ---------- */
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const milliers = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  function decimal(x) {
    if (x === 0) return '0';
    const a = Math.abs(x);
    if (a >= 1e10 || a < 1e-6) {
      const [m, e] = x.toExponential(9).split('e');
      const mant = String(Number(m)).replace('.', ',');
      return `${mant} × 10${String(Number(e)).split('').map(c => SUP[c]).join('')}`;
    }
    const r = Number(x.toPrecision(10));
    const [e, f] = String(r).split('.');
    return milliers(e) + (f ? ',' + f : '');
  }
  const fraction = v => `${v.n < 0 ? '−' : ''}<span class="frac"><span>${milliers(String(Math.abs(v.n)))}</span><span>${milliers(String(v.d))}</span></span>`;
  /* Décomposition en produit de facteurs premiers : 360 → « 2³ × 3² × 5 » */
  const exposant = k => (k > 1 ? String(k).split('').map(c => SUP[c]).join('') : '');
  function decomposer(n) {
    const out = []; let m = n;
    for (let p = 2; p * p <= m; p++) { let k = 0; while (m % p === 0) { m /= p; k++; } if (k) out.push(milliers(String(p)) + exposant(k)); }
    if (m > 1) out.push(milliers(String(m)));
    return out.join(' × ');
  }
  const htmlNombre = (v, enDecimal) => exact(v) && v.d !== 1 && !enDecimal ? fraction(v) : decimal(val(v)).replace(/^-/, '−');

  /* ---------- Interface ---------- */
  const icone = `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="3" width="26" height="34" rx="5" fill="#2b2250"/><rect x="11" y="7" width="18" height="8" rx="2" fill="#bdf5d4"/>${
    [0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${11 + c * 6.5}" y="${19 + r * 5.5}" width="5" height="4" rx="1.2" fill="${c === 2 && r === 0 ? '#ffcf4a' : '#fff'}"/>`).join('')).join('')}</svg>`;

  let jetons = [], ans = Q(0), resultat = null, enDecimal = false, erreur = '', aEgal = false, enFacteurs = false;
  let actif = false, jeuBloque = false, observer = null;

  const bouton = h('button', { class: 'calc-fab', type: 'button', title: 'Calculatrice', 'aria-label': 'Ouvrir la calculatrice', 'aria-expanded': 'false', html: icone });
  const ecranExpr = h('div', { class: 'calc-expr', 'aria-label': 'Calcul' });
  const ecranRes = h('div', { class: 'calc-res', 'aria-live': 'polite' });
  const panneau = h('section', { class: 'calc-panel', role: 'dialog', 'aria-label': 'Calculatrice scientifique', tabindex: '-1', hidden: true });

  const touche = (label, action, cls = '', titre = '') => h('button', { type: 'button', class: 'calc-k ' + cls, title: titre || null, 'aria-label': titre || null, html: label, onclick: () => { action(); panneau.focus({ preventScroll: true }); } });
  const ajoute = cle => () => {
    const j = T[cle];
    if (aEgal) {
      /* Après « = », un opérateur continue avec Ans ; un nombre recommence un calcul */
      jetons = /^(\+|−|×|÷|²|³|\^\(|×10\^\()$/.test(j) ? ['Ans'] : [];
      aEgal = false; resultat = null;
    }
    erreur = '';
    jetons.push(j);
    rendu();
  };
  const effacer = () => { if (aEgal) { aEgal = false; resultat = null; } else jetons.pop(); erreur = ''; rendu(); };
  const toutEffacer = () => { jetons = []; resultat = null; erreur = ''; aEgal = false; rendu(); };
  const egal = () => {
    if (aEgal || !jetons.length) return;
    try {
      resultat = evaluer(jetons, ans);
      ans = resultat; enDecimal = false; enFacteurs = false; erreur = ''; aEgal = true;
    } catch (e) { erreur = e.message; resultat = null; }
    rendu();
  };
  const bascule = () => { if (resultat) { enDecimal = !enDecimal; enFacteurs = false; rendu(); } };
  /* DÉCOMP : calcule si besoin, puis affiche (ou retire) la décomposition du résultat entier */
  const decomp = () => {
    if (!aEgal) egal();
    if (!resultat) return;
    if (!exact(resultat) || resultat.d !== 1 || resultat.n < 2 || resultat.n > 1e12) {
      erreur = 'DÉCOMP : il faut un nombre entier supérieur ou égal à 2';
      resultat = null; aEgal = false; rendu(); return;
    }
    enFacteurs = !enFacteurs; rendu();
  };

  function rendu() {
    const ouvertes = jetons.filter(j => j.endsWith('(')).length - jetons.filter(j => j === ')').length;
    ecranExpr.innerHTML = '';
    ecranExpr.append(jetons.join('') || '\u00a0');
    if (ouvertes > 0 && !aEgal) ecranExpr.append(h('span', { class: 'calc-fantome' }, ')'.repeat(ouvertes)));
    if (erreur) ecranRes.innerHTML = `<span class="calc-err">${MJ.U.esc(erreur)}</span>`;
    else if (resultat && enFacteurs) ecranRes.innerHTML = `<span class="calc-fact">${decomposer(resultat.n)}</span>`;
    else if (resultat) ecranRes.innerHTML = htmlNombre(resultat, enDecimal);
    else ecranRes.innerHTML = '\u00a0';
  }

  const fn = (l, c, t) => touche(l, ajoute(c), 'f', t);
  let clavier = null;
  panneau.append(
    h('div', { class: 'calc-top' },
      h('strong', {}, 'Calculatrice'),
      h('span', { class: 'calc-mode', title: 'Les angles sont en degrés' }, 'DEG'),
      h('button', { type: 'button', class: 'calc-close', 'aria-label': 'Fermer la calculatrice', onclick: () => ouvrir(false) }, '✕')),
    h('div', { class: 'calc-screen' }, ecranExpr, ecranRes),
    (clavier = h('div', { class: 'calc-keys' },
      fn('sin', 'sin', 'sinus (degrés)'), fn('cos', 'cos', 'cosinus (degrés)'), fn('tan', 'tan', 'tangente (degrés)'), fn('π', 'pi', 'pi'), touche('S⇔D', bascule, 'f sd', 'Fraction ⇔ décimal'),
      fn('sin<sup>−1</sup>', 'asin', 'angle dont on connaît le sinus'), fn('cos<sup>−1</sup>', 'acos', 'angle dont on connaît le cosinus'), fn('tan<sup>−1</sup>', 'atan', 'angle dont on connaît la tangente'), fn('x²', 'sq', 'au carré'), fn('x<sup>■</sup>', 'pow', 'puissance'),
      fn('√■', 'sqrt', 'racine carrée'), fn('x³', 'cube', 'au cube'), fn('(', '('), fn(')', ')'), fn('×10<sup>■</sup>', 'e10', 'fois 10 puissance'),
      touche('7', ajoute('7')), touche('8', ajoute('8')), touche('9', ajoute('9')), touche('DEL', effacer, 'del', 'Effacer le dernier'), touche('AC', toutEffacer, 'del', 'Tout effacer'),
      touche('4', ajoute('4')), touche('5', ajoute('5')), touche('6', ajoute('6')), touche('×', ajoute('*'), 'op', 'fois'), touche('÷', ajoute('/'), 'op', 'divisé par'),
      touche('1', ajoute('1')), touche('2', ajoute('2')), touche('3', ajoute('3')), touche('+', ajoute('+'), 'op', 'plus'), touche('−', ajoute('-'), 'op', 'moins'),
      touche('0', ajoute('0')), touche(',', ajoute(','), '', 'virgule'), touche('Ans', ajoute('ans'), '', 'dernier résultat'),
      touche('DÉCOMP', decomp, 'f sd decomp', 'Décomposer en produit de facteurs premiers'), touche('=', egal, 'eq', 'égal'),
    )),
    h('a', { class: 'calc-classwiz', href: CLASSWIZ, target: '_blank', rel: 'noopener' }, 'Ouvrir la ClassWiz ↗'));

  /* Clavier, seulement quand le panneau a le focus (pour ne pas gêner les jeux) */
  panneau.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key, map = { '.': ',', ',': ',', '+': '+', '-': '-', '*': '*', 'x': '*', '/': '/', ':': '/', '(': '(', ')': ')', '^': 'pow', 'p': 'pi', 's': 'sin', 'c': 'cos', 't': 'tan', 'r': 'sqrt', 'a': 'ans' };
    if (/^[0-9]$/.test(k)) ajoute(k)();
    else if (map[k]) ajoute(map[k])();
    else if (k === 'Enter' || k === '=') egal();
    else if (k === 'Backspace') effacer();
    else if (k === 'Delete') toutEffacer();
    else if (k === 'Escape') { ouvrir(false); bouton.focus(); }
    else return;
    e.preventDefault();
  });

  function ouvrir(oui) {
    panneau.hidden = !oui;
    bouton.setAttribute('aria-expanded', String(oui));
    bouton.classList.toggle('on', oui);
    if (oui) { rendu(); panneau.focus({ preventScroll: true }); }
  }
  bouton.addEventListener('click', () => ouvrir(panneau.hidden));

  function majVisibilite() {
    const visible = actif && !jeuBloque;
    bouton.hidden = !visible;
    if (!visible) ouvrir(false);
  }

  document.body.append(bouton, panneau);
  bouton.hidden = true;

  MJ.Calc = {
    /* actif : le chapitre utilise la calculatrice.
       jeu : { zone, regle } sur la page d'un jeu. regle = true (toujours permise), false (jamais)
       ou undefined (cachée dès qu'un chrono ⏱ apparaît dans le jeu). */
    set({ actif: a = false, jeu = null } = {}) {
      if (observer) { observer.disconnect(); observer = null; }
      actif = !!a; jeuBloque = false;
      clavier.classList.toggle('calc-avec-decomp', !!(a && a.decomp));
      if (jeu && actif) {
        if (jeu.regle === false) jeuBloque = true;
        else if (jeu.regle !== true) {
          const verifie = () => { if (jeu.zone.textContent.includes('⏱')) { jeuBloque = true; majVisibilite(); if (observer) { observer.disconnect(); observer = null; } } };
          observer = new MutationObserver(verifie);
          observer.observe(jeu.zone, { childList: true, subtree: true, characterData: true });
          verifie();
        }
      }
      majVisibilite();
    },
    disponible: () => !bouton.hidden,   // le bouton est affiché sur cette page
    ouvrir: () => ouvrir(true),
    evaluer, htmlNombre, decomposer
  };
})(window.MJ);
