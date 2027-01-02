/* Le Cœur du géant · 3e, période 4 (chapitres 14 à 17).
   Un géant de fer dort sur un port. Il lui manque quatre pièces : l’œil (phare, identités remarquables, ch. 14), la voix (atelier, probabilités, ch. 15),
   la main (fonderie, sections et agrandissements, ch. 16), le cœur (citerne, vitesses et débits, ch. 17). On fouille les lieux dans l’ordre que l’on veut ;
   cinq objets cachés servent chacun à un seul endroit. Chaque pièce retrouvée va aussitôt sur le géant. Puis il se réveille : rencontre en mer.
   Ce qui fait avancer porte un contour luisant (E.actif). Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, serie, im } = E, FAIT = E.fait, frac = U.frac, fr = E.fr;
  /* Tous les sons sont faits pour ce jeu (outil sons-geant.py), autour de la Berceuse de Brahms */
  E.bruits(Object.fromEntries(['porte', 'trouve', 'four', 'treuil', 'armoire', 'lumiere', 'verres', 'polir', 'scie', 'coulee', 'roue', 'tuyaux', 'sonar', 'remplir', 'pose-oeil', 'pose-main', 'pose-voix', 'pose-coeur', 'eveil', 'pas', 'appel', 'eclot', 'aube', 'berceuse', 'alerte'].map(n => [n, `geant/${n}.mp3`])));
  E.familles({ cuivre: 'geant/f-cuivre.mp3', verre: 'geant/f-verre.mp3', boite: 'geant/f-boite.mp3' });
  E.fonds({ quai: ['geant/fond-port.mp3', 29.76, .8], atelier: ['geant/fond-atelier.mp3', 29.76, .7], fonderie: ['geant/fond-fonderie.mp3', 29.76, .8], citerne: ['geant/fond-citerne.mp3', 29.76, .8], phare: ['geant/fond-phare.mp3', 29.76, .8], urgence: ['geant/fond-urgence.mp3', 17.28, .8], mer: ['geant/fond-mer.mp3', 17.28, .9] });
  const ORGUE = 'geant/orgue.mp3';

  const V = s => `<i class="var">${s}</i>`, x = V('x'), s_ = n => n > 1 ? 's' : '', mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const div = (html, cl = '') => h('div', { class: cl, html }), img = (n, cl = '', alt = '') => h('img', { src: E.IMG[n], class: cl, alt });
  const nb = (label, o = {}) => champ({ label, large: 3, ...o });
  const ligne = (...p) => h('div', { class: 'ligne grand' }, ...p.map(q => typeof q === 'string' ? h('span', { html: q }) : q.el || q));
  const question = t => h('p', { class: 'question', html: t });
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => typeof vs[i] === 'function' ? vs[i](c.v) : E.egal(String(c.v).replace(/\s*(L\/min|km\/h|m\/s|cm|kg|g|s|min|m)\s*$/i, ''), vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? (b.remove(), oui()) : non(r); }, b = bouton(texte, v); zone.append(b); zone.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat && e.target.matches('input.champ') && b.isConnected) { e.preventDefault(); v(); } }); setTimeout(() => { if (zone.isConnected && matchMedia('(pointer:fine)').matches) cs[0].i.focus({ preventScroll: true }); }, 30); return b; };
  /* Une ligne de tuiles : un nouveau choix remplace le dernier */
  const tuiles = (opts, cl = '') => { let c = null; const b = opts.map((o, i) => h('button', { class: 'tuile ' + cl, type: 'button', 'aria-pressed': 'false', html: o, onclick: () => { c = i; U.sound('pop'); b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(j === i)); }); } })); return { el: h('div', { class: 'barre-choix' }, ...b), b, get v() { return c; }, faux() { if (c != null) { b[c].classList.add('faux'); b[c].setAttribute('aria-pressed', 'false'); } c = null; }, fige() { b.forEach((e, j) => { e.disabled = true; if (j === c) e.classList.add('ok'); }); } }; };
  const choisir = (z, t, bon, texte, oui, non) => { const b = bouton(texte, () => { if (t.v == null) return E.dire('Choisis d’abord une réponse.'); if (!bon(t.v)) { t.faux(); return non(); } t.fige(); b.remove(); oui(); }); z.append(t.el, b); };
  /* Une question à la fois : la suivante remplace la précédente. La partie reprend à la bonne question. */
  const etapes = ({ etat, zone, garder, info }, L) => { etat.e = etat.e || 0; const pts = h('div', { class: 'points', 'aria-hidden': 'true' }), acquis = h('p', { class: 'acquis' }); const suite = () => { zone.querySelectorAll(':scope > .etape').forEach(e => e.remove()); pts.replaceChildren(...L.map((_, i) => h('i', { class: i < etat.e ? 'fait' : i === etat.e ? 'ici' : '' }))); if (!pts.isConnected) zone.append(pts); const z = h('div', { class: 'zone etape' }); zone.append(z); L[etat.e](z, t => { etat.e++; garder(); if (etat.e < L.length) { U.sound('good'); info(''); acquis.textContent = t || ''; if (!acquis.isConnected) zone.append(acquis); suite(); } else pts.querySelectorAll('i').forEach(i => { i.className = 'fait'; }); }); E.typo(zone); }; suite(); };
  const pc = v => s => { const n = E.lire(s); return n != null && (Math.abs(n - v) < 1e-9 || (/%/.test(s) && Math.abs(n - v * 100) < 1e-9)); }; // 3/4 ; 0,75 ; 75 %

  /* ---------- Figures ---------- */
  const SIGNE = { e: '<path d="M0-24L7-8 24-7 11 5 15 22 0 13-15 22-11 5-24-7-7-8Z" fill="#ffd060"/>', l: '<path d="M8-22A23 23 0 1 0 8 22 18 18 0 1 1 8-22Z" fill="#e8f2ff"/>', v: '<path d="M-24 0q8-14 16 0t16 0 16 0M-24 14q8-14 16 0t16 0 16 0" fill="none" stroke="#7ff0e0" stroke-width="5"/>' };
  const NOMS = { e: ['une étoile', 'étoiles'], l: ['une lune', 'lunes'], v: ['une vague', 'vagues'] }, FONDR = { e: '#8a2f34', l: '#31508a', v: '#1d6a66' };
  const roue = s => { const n = s.length, a = 2 * Math.PI / n, p = (r, t) => `${(r * Math.sin(t)).toFixed(1)} ${(-r * Math.cos(t)).toFixed(1)}`; return svg('-170 -190 340 365', `<g class="roue">${s.map((k, i) => `<path d="M0 0L${p(150, i * a - a / 2)}A150 150 0 0 1 ${p(150, i * a + a / 2)}Z" fill="${FONDR[k]}" stroke="#e8c060" stroke-width="4"/><g transform="rotate(${i * 360 / n}) translate(0 -105)">${SIGNE[k]}</g>`).join('')}</g><circle r="22" fill="#e8c060" stroke="#5d3a10" stroke-width="4"/><path d="M0-142L-15-182H15Z" fill="#fff" stroke="#0b1620" stroke-width="4"/>`, `Une roue de ${n} secteurs égaux`, 'carree'); };
  const NOTES = ['grave', 'moyenne', 'aiguë'];
  const ACCORD = { diff: ['les deux notes sont différentes', (i, j) => i !== j], aigu: ['il y a au moins une note aiguë', (i, j) => i === 2 || j === 2], grave: ['il y a au moins une note grave', (i, j) => i === 0 || j === 0] };
  const cases = t => [0, 1, 2].reduce((n, i) => n + [0, 1, 2].filter(j => ACCORD[t][1](i, j)).length, 0);
  const SECTION = { d: 'un disque', c: 'un carré', r: 'un rectangle', t: 'un triangle' };
  const SOLIDE = { 'cylindre-d': ['un cylindre', 'parallèlement à sa base', 'd'], 'cylindre-r': ['un cylindre', 'parallèlement à son axe', 'r'], 'cone-d': ['un cône', 'parallèlement à sa base', 'd'], 'pyramide-c': ['une pyramide à base carrée', 'parallèlement à sa base', 'c'], 'boule-d': ['une boule', 'par un plan', 'd'], 'cube-c': ['un cube', 'parallèlement à une face', 'c'], 'pave-r': ['un pavé droit', 'parallèlement à une face', 'r'] };
  const FORME = { d: '<circle r="22"/>', c: '<path d="M-20-20H20V20H-20Z"/>', r: '<path d="M-28-16H28V16H-28Z"/>', t: '<path d="M0-22L25 20H-25Z"/>' };
  const VANNES = [['rouge', 5, '#c9443a'], ['jaune', 10, '#d8a02f'], ['bleue', 20, '#3f8fc0']];

  /* ---------- Les pièces et la suite de l’histoire ---------- */
  const PIECES = { oeil: ['L’œil', 'au phare', 'oeil', 'phare'], voix: ['La voix', 'à l’atelier', 'voix', 'atelier'], main: ['La main', 'à la fonderie', 'maing', 'fonderie'], coeur: ['Le cœur', 'dans la citerne', 'coeur', 'citerne'] };
  const posees = () => Object.keys(PIECES).filter(E.posee), reste = () => 4 - posees().length, tout = () => !reste();
  const redessiner = () => { E.dessiner(); E.dire(conseil()); };
  /* Pièce retrouvée : elle part tout de suite sur le géant, puis on revient dans le lieu */
  const poser = id => async () => { await E.cine({ id: 'pose-' + id }); E.dessiner(); E.dire(tout() ? 'Boulon : « Les quatre pièces sont en place ! Retourne au port et réveille le géant ! »' : `Boulon : « ${PIECES[id][0]}, c’est fait ! Encore ${reste()} pièce${s_(reste())} à trouver. ${conseil().replace('Boulon : « ', '')}`); };

  const R0 = {
    idr: `<p>(${V('a')} + ${V('b')})² = ${V('a')}² + 2${V('ab')} + ${V('b')}²</p><p>(${V('a')} − ${V('b')})² = ${V('a')}² − 2${V('ab')} + ${V('b')}²</p><p>(${V('a')} + ${V('b')})(${V('a')} − ${V('b')}) = ${V('a')}² − ${V('b')}²</p>`
  };
  const ENIGMES = [
    /* ================= L’atelier : la voix ================= */
    {
      id: 'roue', ch: 15, titre: 'La roue de Madame Hasard', partie: 'Calculer une probabilité',
      tirage: R => { const [e, l, v] = R.un([[3, 4, 1], [3, 1, 4], [5, 2, 3], [3, 5, 2], [3, 2, 5], [1, 5, 2]]); return { e, l, v, n: e + l + v, s: R.melange([...'e'.repeat(e), ...'l'.repeat(l), ...'v'.repeat(v)]) }; },
      consigne: '« Approche, et affronte le hasard ! » Tous les secteurs de la roue sont égaux. Madame Hasard te pose trois questions.',
      rendu(ctx) {
        const { d, zone, ok, non, info } = ctx, fig = div(roue(d.s), 'figure'), droite = h('div', { class: 'zone' }); zone.append(h('div', { class: 'deux' }, fig, droite));
        let tour = 0; const g = fig.querySelector('.roue'), K = ['e', 'l', 'v'], max = Math.max(d.e, d.l, d.v);
        const p = (q, v, aide, t) => (z, suite) => { const c = nb('Probabilité', { large: 4 }); z.append(question(q), ligne('P =', c), h('p', { class: 'petit' }, 'Une fraction suffit, par exemple 2/5.')); valider(z, [c], [pc(v)], 'Répondre', () => suite(t), () => non(aide)); };
        etapes({ ...ctx, zone: droite }, [
          p('Quelle est la probabilité de tomber sur une <b>étoile</b> ?', d.e / d.n, `Compte les étoiles, sur ${d.n} secteurs en tout.`, `P(étoile) = ${d.e}/${d.n}`),
          p('Et la probabilité de <b>ne pas</b> tomber sur une étoile ?', 1 - d.e / d.n, `Ce qui reste : 1 − ${d.e}/${d.n}.`, `P(pas d’étoile) = ${d.n - d.e}/${d.n}`),
          (z, suite) => { const t = tuiles(K.map(k => svg('-34 -34 68 68', SIGNE[k], NOMS[k][0], 'signe'))); z.append(question('Sur quoi paries-tu pour avoir le <b>plus de chances</b> de gagner ?')); choisir(z, t, i => d[K[i]] === max, 'Parier', () => {
            const b = bouton('Lancer la roue', async () => { b.disabled = true; const k = K[t.v], j = Math.floor(Math.random() * d.n); tour += 1440; g.style.transform = `rotate(${tour - j * 360 / d.n}deg)`; await new Promise(f => setTimeout(f, 2300)); if (!zone.isConnected) return; if (d.s[j] === k) { b.remove(); suite(); ok('Gagné ! « Tu sais parier, toi. Passons à la musique ! »'); } else { b.disabled = false; info('Perdu ! Même le meilleur pari peut perdre. Relance la roue.'); } }); z.append(b);
          }, () => non('Compte les secteurs de chaque sorte.')); }]);
      },
      rappel: `<p>Quand toutes les issues ont la même chance : P(A) = ${frac('issues favorables', 'issues possibles')}.</p><p>Événement contraire : P(non A) = 1 − P(A).</p><p>Exemple : avec 4 billes rouges sur 9, P(rouge) = ${frac(4, 9)} et P(pas rouge) = ${frac(5, 9)}.</p>`,
      pouce: d => `<p>La roue a ${d.n} secteurs : ${d.e} étoile${s_(d.e)}, ${d.l} lune${s_(d.l)}, ${d.v} vague${s_(d.v)}.</p>`,
      solution: d => `<p>P(étoile) = <b>${d.e}/${d.n}</b>. P(pas d’étoile) = <b>${d.n - d.e}/${d.n}</b>. Le meilleur pari : <b>${['e', 'l', 'v'].filter(k => d[k] === Math.max(d.e, d.l, d.v)).map(k => NOMS[k][0]).join(' ou ')}</b>.</p>`,
      suite: () => redessiner(), victoire: 'Madame Hasard : « Reviens me voir, il me reste une boîte à ouvrir ! »', apres: 'Madame Hasard sourit.'
    },
    {
      id: 'tuyaux', ch: 15, titre: 'La boîte à voix', partie: 'Expérience à deux épreuves',
      tirage: R => ({ t: R.un(['diff', 'aigu', 'grave']) }),
      consigne: d => h('span', { html: `La voix du géant est un petit orgue. Il joue deux notes au hasard, l’une après l’autre : grave, moyenne ou aiguë. La boîte s’ouvre si <b>${ACCORD[d.t][0]}</b>.` }),
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx, n = cases(d.t), I = [0, 1, 2]; etat.c = etat.c || {};
        const B = I.map(i => I.map(j => { const k = `${i}${j}`, b = h('button', { class: 'case-note', type: 'button', 'aria-pressed': String(!!etat.c[k]), 'aria-label': `${NOTES[i]} puis ${NOTES[j]}`, onclick: () => { if (etat.e) return; etat.c[k] = !etat.c[k]; b.classList.remove('faux'); b.setAttribute('aria-pressed', String(etat.c[k])); U.sound('pop'); garder(); } }, `${NOTES[i]} ; ${NOTES[j]}`); return b; }));
        zone.append(h('div', { class: 'defile' }, h('table', {}, h('tr', {}, h('th', {}, '1ʳᵉ \\ 2ᵉ'), ...I.map(j => h('th', {}, NOTES[j]))), ...I.map(i => h('tr', {}, h('th', {}, NOTES[i]), ...B[i].map(b => h('td', {}, b)))))));
        etapes(ctx, [(z, suite) => { z.append(question('Touche toutes les cases où la boîte s’ouvre.')); const go = bouton('Vérifier', () => { let trop = 0, manque = 0; I.forEach(i => I.forEach(j => { const v = ACCORD[d.t][1](i, j), m = !!etat.c[`${i}${j}`]; if (m && !v) { trop++; B[i][j].classList.add('faux'); } if (v && !m) manque++; })); if (!trop && !manque) { go.remove(); return suite('Toutes les bonnes cases sont allumées.'); } non(trop ? 'Dans les cases rouges, la boîte reste fermée.' : `Il manque encore ${manque} case${s_(manque)}.`); }); z.append(go); },
          (z, suite) => { const c = nb('Probabilité que la boîte s’ouvre', { large: 4 }); z.append(question('Les neuf cases ont la même chance. Quelle est la probabilité que la boîte s’ouvre ?'), ligne('P(s’ouvre) =', c)); valider(z, [c], [pc(n / 9)], 'Jouer les deux notes', () => { suite(); ok('Les deux notes sonnent, et la boîte s’ouvre. Voilà la voix du géant !'); }, () => non('Compte les cases allumées, sur 9 cases en tout.')); }]);
      },
      rappel: `<p>Pour deux épreuves, on range toutes les issues dans un <b>tableau à double entrée</b>, puis on compte les cases favorables.</p><p>Exemple : deux lancers d’une pièce, 4 cases. P(deux fois pile) = ${frac(1, 4)}.</p>`,
      pouce: () => '<p>Avance ligne par ligne. Si la première note est grave, quelles deuxièmes notes ouvrent la boîte ?</p>',
      solution: d => `<p>Cases : ${[0, 1, 2].flatMap(i => [0, 1, 2].filter(j => ACCORD[d.t][1](i, j)).map(j => `(${NOTES[i]} ; ${NOTES[j]})`)).join(', ')}. P(s’ouvre) = <b>${cases(d.t)}/9</b>.</p>`,
      suite: poser('voix'), victoire: 'La voix du géant !', apres: 'Madame Hasard s’est rendormie.'
    },
    /* ================= La fonderie : la main ================= */
    {
      id: 'coupe', ch: 16, titre: 'La scie à solides', partie: 'Sections de solides',
      tirage: R => R.melange([R.un(['cylindre-d', 'cylindre-r']), R.un(['cone-d', 'pyramide-c']), R.un(['boule-d', 'cube-c', 'pave-r'])]),
      consigne: 'Pour faire les doigts, il faut couper trois blocs. Avant de lancer la scie, annonce la forme de la coupe.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, K = ['d', 'c', 'r', 't'];
        etapes(ctx, d.map((n, i) => (z, suite) => {
          const [nom, sens, f] = SOLIDE[n], vue = img('s-' + n, 'solide', `${nom} et un plan rouge`), t = tuiles(K.map(k => svg('-32 -28 64 56', `<g fill="#ff8a70">${FORME[k]}</g>`, '', 'signe') + SECTION[k]), 'forme');
          z.append(question(`Bloc ${i + 1} sur 3 : on coupe <b>${nom}</b> ${sens}. Quelle forme obtient-on ?`), h('div', { class: 'etabli' }, vue));
          choisir(z, t, j => K[j] === f, 'Lancer la scie', () => { E.bruitage('scie'); vue.src = E.IMG[`s-${n}-x`]; vue.classList.add('coupe'); const fin = i === 2; if (!fin) z.append(h('p', { class: 'acquis' }, `La section est ${SECTION[f]}.`), bouton('Bloc suivant', () => suite())); if (fin) { suite(); ok(`La section est ${SECTION[f]}. Les trois blocs sont coupés !`); } }, () => non('Imagine la trace du plan rouge sur le bloc : quels bords a-t-elle ?'));
        }));
      },
      rappel: '<p>Couper un solide par un plan donne une <b>section</b>.</p><p>Plan parallèle à la base : un disque pour le cylindre et le cône, un carré pour la pyramide à base carrée.</p><p>Cylindre coupé parallèlement à son axe : un rectangle. Boule : toujours un disque. Pavé ou cube coupé parallèlement à une face : la même forme que cette face.</p>',
      pouce: () => '<p>Pense à un saucisson : coupé bien droit, il donne des rondelles. Coupé dans sa longueur, il donne de longues tranches.</p>',
      solution: d => `<p>${d.map(n => `${SOLIDE[n][0]}, ${SOLIDE[n][1]} : <b>${SECTION[SOLIDE[n][2]]}</b>`).join('<br>')}</p>`,
      suite: () => redessiner(), victoire: 'Boulon : « Les doigts sont prêts ! »', apres: 'Les trois blocs sont coupés.'
    },
    {
      id: 'coulee', ch: 16, titre: 'Une main de géant', partie: 'Agrandissement : longueurs, aires, volumes',
      tirage: R => { const k = R.un([10, 5, 3]); return { k, a: R.un(k === 10 ? [20, 15, 30] : [20, 30]), p: k === 3 ? R.un([2, 3]) : R.un([2, 4]) }; },
      consigne: 'La petite main de l’inventrice est le modèle réduit de la vraie. Le creuset est brûlant : il reste à régler la machine.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx; zone.append(h('div', { class: 'mains', 'aria-hidden': 'true' }, h('div', {}, img('petitemain', 'petite'), h('b', {}, `${d.a} cm`)), h('span', {}, '× ?'), h('div', {}, img('maing', 'grande'), h('b', {}, `${d.k * d.a} cm`))));
        const fl = zone.querySelector('.mains span'), maj = () => { if (ctx.etat.e) fl.textContent = '× ' + d.k; }; maj();
        etapes(ctx, [
          (z, suite) => { const c = nb('Rapport d’agrandissement'); z.append(question(`Le modèle mesure ${d.a} cm, la vraie main ${d.k * d.a} cm. Par combien faut-il multiplier les longueurs ?`), ligne('×', c)); valider(z, [c], [d.k], 'Régler', () => { suite(`Longueurs : × ${d.k}`); maj(); }, () => non(`${d.a} × ? = ${d.k * d.a}`)); },
          (z, suite) => { const c = nb('Peinture', { unite: 'g', large: 4 }); z.append(question(`Il faut ${d.p} g de peinture pour couvrir le modèle. Et pour la vraie main ?`), ligne(c)); valider(z, [c], [d.p * d.k ** 2], 'Préparer la peinture', () => suite(`Aires : × ${d.k}² = ${d.k ** 2}`), () => non(`La peinture couvre une aire : elle est multipliée par ${d.k} × ${d.k}.`)); },
          (z, suite) => { const c = nb('Métal', { unite: 'kg', large: 4 }); z.append(question('Le modèle contient 1 kg de métal. Et la vraie main ?'), ligne(c)); valider(z, [c], [d.k ** 3], 'Couler le métal', () => { suite(); ok(`Volumes : × ${d.k}³ = ${mil(d.k ** 3)}. Le métal remplit le moule !`); }, () => non(`Le métal remplit un volume : il est multiplié par ${d.k} × ${d.k} × ${d.k}.`)); }]);
      },
      rappel: `<p>Dans un agrandissement ou une réduction de rapport ${V('k')} :</p><p>les longueurs sont multipliées par ${V('k')}, les aires par ${V('k')}², les volumes par ${V('k')}³.</p><p>Exemple avec ${V('k')} = 2 : aires × 4, volumes × 8.</p>`,
      pouce: d => `<p>Rapport : ${d.k * d.a} ÷ ${d.a} = ${d.k}. Puis ${d.k} × ${d.k} = ${d.k ** 2} et ${d.k ** 2} × ${d.k} = ${mil(d.k ** 3)}.</p>`,
      solution: d => `<p>Longueurs : <b>× ${d.k}</b>. Peinture : ${d.p} × ${d.k ** 2} = <b>${d.p * d.k ** 2} g</b>. Métal : ${d.k}³ = <b>${mil(d.k ** 3)} kg</b>.</p>`,
      suite: poser('main'), victoire: 'Une main toute neuve !', apres: 'Le moule est vide : la main est sur le géant.'
    },
    /* ================= La citerne : le cœur ================= */
    {
      id: 'bouees', ch: 17, titre: 'La forme dans la brume', partie: 'Vitesse et durée',
      tirage: R => { const [d, t] = R.un([[3, 10], [2, 10], [5, 15], [4, 10], [3, 6], [5, 10]]), v = d * 60 / t; return { d, t, v, D: v / R.un(v % 3 ? [2] : [2, 3]) }; },
      consigne: 'Le sonar a repéré quelque chose d’énorme qui nage vers le port. Combien de temps nous reste-t-il ?',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, T = (a, b, t, c = '#fff', s = 26) => `<text x="${a}" y="${b}" text-anchor="middle" font-size="${s}" fill="${c}">${t}</text>`, bouee = a => `<path d="M${a} 78v42" stroke="#ffc45a" stroke-width="6"/><circle cx="${a}" cy="74" r="13" fill="#ff7d5c"/>`;
        zone.append(div(svg('0 0 720 176', `<rect width="720" height="176" rx="18" fill="#06261f"/>${serie(9, i => `<path d="M${40 + i * 80} 0V176" stroke="#1f7a5a" opacity=".35"/>`)}<path d="M60 120H660" stroke="#4fe0a8" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>${bouee(80)}${bouee(290)}<path d="M640 120V70h34v50M640 70l17-18 17 18" fill="#2f6a5a" stroke="#4fe0a8" stroke-width="4"/><g class="bip">${im('bebe', 262, 52, 64)}</g>${T(185, 104, d.d + ' km', '#ffe2a0')}${T(185, 156, d.t + ' min', '#ffe2a0')}${T(470, 104, fr(d.D) + ' km', '#9ff0d0')}${T(470, 156, 'temps ?', '#9ff0d0')}${T(657, 156, 'Port', '#9ff0d0', 22)}`, `Deux bouées à ${d.d} km l’une de l’autre, puis le port à ${fr(d.D)} km`), 'figure'));
        etapes(ctx, [
          (z, suite) => { const c = nb('Vitesse', { unite: 'km/h' }); z.append(question(`Entre deux bouées, elle a fait ${d.d} km en ${d.t} min. Combien de kilomètres ferait-elle en <b>1 heure</b> ?`), ligne('Vitesse :', c)); valider(z, [c], [d.v], 'Valider', () => suite(`Elle nage à ${d.v} km/h.`), () => non(`Dans 60 min, combien de fois ${d.t} min ?`)); },
          (z, suite) => { const c = nb('Durée', { unite: 'min' }); z.append(question(`À ${d.v} km/h, combien de minutes lui faut-il pour faire les ${fr(d.D)} km qui restent ?`), ligne('Durée :', c)); valider(z, [c], [60 * d.D / d.v], 'Valider', () => { suite(); ok(`Elle sera là dans ${60 * d.D / d.v} minutes. Vite, le cœur !`); }, () => non(`Elle fait ${d.v} km en 60 min. ${fr(d.D)} km, c’est ${d.v / d.D} fois moins.`)); }]);
      },
      rappel: `<p>${V('v')} = ${frac(V('d'), V('t'))}, ${V('d')} = ${V('v')} × ${V('t')} et ${V('t')} = ${frac(V('d'), V('v'))}.</p><p>Exemple : 7 km en 20 min. Une heure, c’est 3 fois 20 min, donc 3 × 7 = 21 km : la vitesse est 21 km/h.</p>`,
      pouce: d => `<p>60 ÷ ${d.t} = ${60 / d.t}. Puis ${d.v} ÷ ${fr(d.D)} = ${d.v / d.D}.</p>`,
      solution: d => `<p>Vitesse : ${d.d} × ${60 / d.t} = <b>${d.v} km/h</b>. Durée : 60 ÷ ${d.v / d.D} = <b>${60 * d.D / d.v} min</b>.</p>`,
      suite: () => redessiner(), victoire: 'Le sonar a parlé. Il faut remplir la cuve !', apres: 'Sur l’écran, la forme approche toujours.'
    },
    {
      id: 'remplir', ch: 17, titre: 'Le cœur au fond de la cuve', partie: 'Calculer un débit',
      tirage: R => { const [V_, t] = R.un([[60, 4], [100, 4], [90, 3], [50, 2], [45, 3], [70, 2], [60, 2], [75, 3]]); return { V: V_, t, D: V_ / t }; },
      consigne: 'Le cœur du géant est au fond de la cuve. Remplis-la : il flottera jusqu’en haut. Mais l’eau doit couler au bon débit !',
      rendu(ctx) {
        const { d, zone, ok, non, etat, garder } = ctx; etat.o = etat.o || [0, 0, 0];
        etapes(ctx, [
          (z, suite) => { const c = nb('Débit', { unite: 'L/min' }); z.append(question(`Il faut <b>${d.V} L</b> en <b>${d.t} min</b>. Combien de litres doivent couler chaque minute ?`), ligne('Débit :', c)); valider(z, [c], [d.D], 'Valider', () => suite(`Débit à régler : ${d.D} L/min`), () => non(`Partage ${d.V} L en ${d.t} minutes égales.`)); },
          (z, suite) => {
            const tot = () => VANNES.reduce((s, v, i) => s + etat.o[i] * v[1], 0), B = VANNES.map(([n, q, c], i) => h('button', { class: 'vanne-b', type: 'button', style: `--c:${c}`, 'aria-pressed': String(!!etat.o[i]), onclick: () => { etat.o[i] = etat.o[i] ? 0 : 1; U.sound('pop'); garder(); B[i].setAttribute('aria-pressed', String(!!etat.o[i])); } }, div(svg('-60 -60 120 120', `<circle r="46" fill="none" stroke="${c}" stroke-width="13"/><path d="M-46 0H46M0-46V46" stroke="${c}" stroke-width="9"/><circle r="12" fill="#e8c060"/>`, '', 'signe')), h('b', {}, `${q} L/min`), h('span', {}, `vanne ${n}`)));
            z.append(question(`Ouvre les vannes qu’il faut pour obtenir <b>${d.D} L/min</b> en tout.`), h('div', { class: 'vannes' }, ...B));
            const b = bouton('Remplir la cuve', () => { const s = tot(); if (!s) return E.dire('Toutes les vannes sont fermées.'); if (s !== d.D) return non(`Avec ces vannes, il coule ${s} L/min. Il faut ${d.D} L/min.`); b.remove(); suite(); ok('L’eau monte, et le cœur avec elle… Il est tiède. On dirait qu’il bat déjà !'); }); z.append(b);
          }]);
      },
      rappel: `<p>Un débit est un volume par unité de temps : ${V('D')} = ${frac(V('V'), V('t'))}.</p><p>Exemple : 40 L en 5 min, cela fait 40 ÷ 5 = 8 L/min.</p>`,
      pouce: d => `<p>${d.V} ÷ ${d.t} = ${d.D}. Cherche ${d.D} avec 5, 10 et 20, chaque nombre une seule fois.</p>`,
      solution: d => `<p>Débit : ${d.V} ÷ ${d.t} = <b>${d.D} L/min</b>. Vannes : <b>${[[5, 10, 20], [5, 10], [5, 20], [10, 20], [5], [10], [20]].find(L => L.reduce((a, b) => a + b) === d.D).map(q => VANNES.find(v => v[1] === q)[0]).join(', ')}</b>.</p>`,
      suite: poser('coeur'), victoire: 'Le cœur du géant !', apres: 'La cuve est pleine, le cœur est sur le géant.'
    },
    /* ================= Le phare : l’œil ================= */
    {
      id: 'verres', ch: 14, titre: 'Les trois verres', partie: 'Développer avec les identités remarquables',
      tirage: R => { const b = R.ent(3, 6); return { b, o: R.melange([0, 1, 2, 3, 4]) }; },
      consigne: 'L’œil du géant a perdu ses trois verres. Regarde à travers : tout est flou. Chaque bon verre rendra l’image plus nette.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, b = d.b, N = [`${x}² + ${2 * b}${x} + ${b * b}`, `${x}² − ${2 * b}${x} + ${b * b}`, `${x}² − ${b * b}`, `${x}² + ${b * b}`, `${x}² + ${b}${x} + ${b * b}`], Q = [`(${x} + ${b})²`, `(${x} − ${b})²`, `(${x} + ${b})(${x} − ${b})`];
        const vue = h('div', { class: 'hublot' }, img('approche', '', 'Une forme dans la brume')), droite = h('div', { class: 'zone' }), net = () => vue.style.setProperty('--flou', [13, 7, 3, 0][ctx.etat.e || 0] + 'px'); zone.append(h('div', { class: 'deux' }, vue, droite)); net();
        etapes({ ...ctx, zone: droite }, Q.map((q, i) => (z, suite) => { const t = tuiles(d.o.map(j => N[j]), 'verre'); z.append(question(`Verre ${i + 1} sur 3. Lequel est égal à <b class="nb">${q}</b> ?`)); choisir(z, t, k => d.o[k] === i, 'Poser le verre', () => { suite(); net(); if (i === 2) ok('L’image est nette : dans la brume, il y a une créature immense !'); }, () => non(i < 2 ? `N’oublie pas le double produit : 2 × x × ${b}.` : 'Les termes du milieu s’annulent.')); }));
      },
      rappel: R0.idr + `<p>Exemple : (${x} + 7)² = ${x}² + 14${x} + 49.</p>`,
      pouce: d => `<p>2 × ${x} × ${d.b} = ${2 * d.b}${x}, et ${d.b}² = ${d.b * d.b}.</p>`,
      solution: d => `<p>(${x} + ${d.b})² = <b>${x}² + ${2 * d.b}${x} + ${d.b * d.b}</b><br>(${x} − ${d.b})² = <b>${x}² − ${2 * d.b}${x} + ${d.b * d.b}</b><br>(${x} + ${d.b})(${x} − ${d.b}) = <b>${x}² − ${d.b * d.b}</b></p>`,
      suite: () => redessiner(), victoire: 'Boulon : « Elle est gigantesque… Il faut encore régler l’œil ! »', apres: 'Les trois verres sont en place.'
    },
    {
      id: 'polir', ch: 14, titre: 'Le réglage de l’œil', partie: 'Calculer de tête avec les identités',
      tirage: R => ({ n: R.un([20, 30, 40, 50]) }),
      consigne: 'Trois bagues à régler, trois grands calculs… mais avec les identités remarquables, ils se font de tête !',
      rendu(ctx) {
        const { d: { n }, zone, ok, non } = ctx, L = [[`${n + 1}²`, `(${n} + 1)²`, `${n}² + 2 × ${n} × 1 + 1²`, (n + 1) ** 2, `${n}² = ${n * n}, et 2 × ${n} = ${2 * n}. Ajoute tout, avec 1.`], [`${n - 1}²`, `(${n} − 1)²`, `${n}² − 2 × ${n} × 1 + 1²`, (n - 1) ** 2, `${n * n} − ${2 * n}, puis + 1.`], [`${n + 1} × ${n - 1}`, `(${n} + 1)(${n} − 1)`, `${n}² − 1²`, n * n - 1, `${n * n} − 1.`]];
        etapes(ctx, L.map(([q, a, b, v, aide], i) => (z, suite) => { const c = nb('Résultat', { large: 5 }); z.append(question(`Bague ${i + 1} sur 3`), h('p', { class: 'calcul-tete' }, h('b', {}, q), h('span', {}, `= ${a}`), h('span', {}, `= ${b}`)), ligne('=', c)); valider(z, [c], [v], 'Tourner la bague', () => { suite(`${q} = ${mil(v)}`); if (i === 2) ok(`${q} = ${mil(v)}. Clic ! L’œil est réglé.`); }, () => non(aide)); }));
      },
      rappel: R0.idr + '<p>Exemple : 101² = (100 + 1)² = 10 000 + 200 + 1 = 10 201.</p>',
      pouce: ({ n }) => `<p>${n}² = ${mil(n * n)} et 2 × ${n} × 1 = ${2 * n}.</p>`,
      solution: ({ n }) => `<p>${n + 1}² = <b>${mil((n + 1) ** 2)}</b><br>${n - 1}² = <b>${mil((n - 1) ** 2)}</b><br>${n + 1} × ${n - 1} = <b>${mil(n * n - 1)}</b></p>`,
      suite: poser('oeil'), victoire: 'L’œil du géant !', apres: 'La cage est vide : l’œil est sur le géant.'
    },
    /* ================= En mer ================= */
    {
      id: 'rencontre', ch: 0, titre: 'Face à la créature', partie: 'Les quatre pièces servent une dernière fois',
      tirage: R => { const [n, p, t] = R.un([[20, 20, 4], [20, 20, 5], [30, 18, 2], [30, 30, 5]]); return { n, p, t, v: p / t, m: R.ent(2, 5), c: R.melange([['bleue', 7, 10, 70], ['rouge', 4, 5, 80], ['verte', 3, 4, 75]]) }; },
      consigne: 'Elle est là, dans la brume. Le géant attend tes ordres.',
      rendu(ctx) {
        const { d, zone, ok, non } = ctx, ic = n => img(n, 'icone'), Dm = d.n * d.n;
        etapes(ctx, [
          (z, suite) => { const c = nb('Distance', { unite: 'm', large: 4 }); z.append(ic('oeil'), question(`<b>L’œil</b> mesure la distance : ${d.n + 1} × ${d.n - 1}, c’est-à-dire ${d.n}² − 1².`), ligne('Distance :', c)); valider(z, [c], [Dm - 1], 'Mesurer', () => suite(`Elle est à ${Dm - 1} m, presque ${Dm} m.`), () => non(`${d.n}² = ${Dm}, puis enlève 1.`)); },
          (z, suite) => { const c = nb('Vitesse', { unite: 'm/s' }); z.append(img('eveil', 'bande'), question(`<b>Le géant</b> fait un pas de ${d.p} m toutes les ${d.t} s. Quelle est sa vitesse ?`), ligne('Vitesse :', c)); valider(z, [c], [d.v], 'En avant !', () => { E.bruitage('pas'); suite(`Il marche à ${d.v} m/s.`); }, () => non(`${d.p} m partagés en ${d.t} secondes.`)); },
          (z, suite) => { const c = nb('Durée', { unite: 's' }); z.append(img('eveil', 'bande'), question(`Il reste ${Dm} m à parcourir à ${d.v} m/s. Dans combien de secondes sera-t-il devant elle ?`), ligne('Durée :', c)); valider(z, [c], [Dm / d.v], 'Avancer', () => { E.bruitage('eclot'); suite('Crac ! Le cœur du géant vient de s’ouvrir…'); }, () => non(`${Dm} ÷ ${d.v}`)); },
          (z, suite) => { const c = nb('Masse', { unite: 'kg', large: 5 }); z.append(img('bebe', 'icone grande'), question(`Deux yeux te regardent. Ce cœur, c’était un <b>œuf</b> ! Le petit pèse ${d.m} kg. Sa mère a la même forme, mais 10 fois plus longue. Combien pèse-t-elle ?`), ligne('Masse :', c)); valider(z, [c], [d.m * 1000], 'Comprendre', () => suite(`${d.m * 1000} kg, soit ${d.m} tonnes : elle ne vient pas attaquer, elle cherche son petit !`), () => non('Longueurs × 10, donc volumes et masses × 10 × 10 × 10.')); },
          (z, suite) => { const t = tuiles(d.c.map(([n, a, b]) => `Berceuse ${n}<small>${a} fois sur ${b}</small>`), 'chanson'); z.append(ic('voix'), question('<b>La voix</b> connaît trois berceuses. Dans le journal de l’inventrice, voici combien de fois chacune calme les bêtes. Laquelle a le plus de chances de marcher ?')); choisir(z, t, i => d.c[i][3] === 80, 'Chanter', () => { E.bruitage('berceuse'); suite(); ok('Le géant chante. La créature ferme les yeux et se penche vers lui…'); }, () => non(`En pourcentages : ${d.c.map(([, a, b, p]) => `${a}/${b} = ${p} %`).join(' ; ')}.`)); }]);
      },
      rappel: `<p>(${V('a')} + ${V('b')})(${V('a')} − ${V('b')}) = ${V('a')}² − ${V('b')}²</p><p>${V('v')} = ${frac(V('d'), V('t'))} et ${V('t')} = ${frac(V('d'), V('v'))}</p><p>Agrandissement de rapport ${V('k')} : volumes (et masses) × ${V('k')}³.</p><p>Pour comparer des probabilités, on peut les écrire en pourcentages.</p>`,
      pouce: d => `<p>${d.n}² = ${d.n * d.n} ; ${d.p} ÷ ${d.t} = ${d.v} ; 10³ = 1 000 ; ${d.c.map(([, a, b, p]) => `${a}/${b} = ${p} %`).join(' ; ')}.</p>`,
      solution: d => `<p>Distance : <b>${d.n * d.n - 1} m</b>. Vitesse : <b>${d.v} m/s</b>. Durée : <b>${d.n * d.n / d.v} s</b>. Masse : ${d.m} × 1 000 = <b>${mil(d.m * 1000)} kg</b>. Berceuse : <b>la rouge</b> (4/5 = 80 %).</p>`,
      suite: () => { E.dessiner(); fin(); }, victoire: 'La créature écoute…', apres: 'La créature attend, la tête penchée.'
    }
  ];
  /* Le dernier geste : rendre le cœur */
  const fin = () => E.fenetre('Le cœur du géant', 'Un dernier choix', h('div', { class: 'corps' }, h('div', { class: 'zone' }, img('coeur', 'icone grande'), question('Sans son cœur, le géant ne marchera plus jamais. Mais il tend déjà la main vers le petit. Il a compris, lui aussi.'), h('button', { class: 'btn brillant', type: 'button', onclick: async () => { E.fermer(); E.marquer('rendu'); await E.cine({ id: 'rendre' }); await E.cine({ id: 'aube' }); E.gagner(); } }, 'Rendre le petit à sa mère'))));

  /* ---------- Objets à trouver, et l’endroit où chacun sert ---------- */
  const OBJETS = {
    jeton: ['un jeton de cuivre', 'quai', 'un jeton traîne sur les pavés du port', 'Un vieux jeton ! Il doit servir à faire marcher une machine.'],
    cle: ['une clé', 'quai', 'une clé brille au port, au pied d’un lampadaire', 'Une clé de laiton. Qu’ouvre-t-elle ? Sûrement un meuble en métal.'],
    petitemain: ['une petite main de laiton', 'atelier', 'l’armoire de l’atelier cache quelque chose', 'C’est le modèle réduit de la main du géant ! À la fonderie, on pourra en faire une grande.'],
    manivelle: ['une manivelle', 'fonderie', 'une manivelle est posée contre le mur de la fonderie', 'Une manivelle ! Il doit y avoir un treuil quelque part.'],
    lanterne: ['une lanterne', 'phare', 'il y a une lanterne dans la salle du phare', 'Une lanterne allumée : parfait pour un endroit très sombre.'],
    charbon: ['un seau de charbon', 'citerne', 'un seau de charbon est rangé dans la citerne', 'Du charbon bien sec. De quoi rallumer un four !']
  };
  const SAC = Object.fromEntries(Object.entries(OBJETS).map(([id, [nom]]) => [id, { nom, img: `<img src="${E.IMG[id]}" alt="">` }]));
  const ramasser = id => () => { E.etat().vus['o-' + id] = 1; E.prendre(id); E.bruitage('trouve'); E.dessiner(); E.dire(`Boulon : « ${OBJETS[id][3]} »`); };
  const servir = (id, fait, son, t) => () => { E.jeter(id); E.marquer(fait); E.bruitage(son); E.dessiner(); E.dire(t); return true; };
  const USAGES = {
    'atelier automate jeton': servir('jeton', 'reveil', 'roue', 'Le jeton tombe… Madame Hasard ouvre les yeux ! Touche-la pour jouer.'),
    'atelier armoire cle': servir('cle', 'ouverte', 'armoire', 'L’armoire s’ouvre en grinçant. Il y a une petite main de laiton à l’intérieur !'),
    'fonderie four charbon': servir('charbon', 'feu', 'four', 'Le four ronfle, le métal commence à fondre dans le creuset !'),
    'fonderie table petitemain': servir('petitemain', 'modele', 'trouve', 'La petite main est posée sur le sable : c’est le modèle.'),
    'phare treuil manivelle': servir('manivelle', 'descendu', 'treuil', 'La manivelle tourne, et la cage de l’œil descend jusqu’à toi. Touche-la !'),
    'citerne noir lanterne': servir('lanterne', 'lumiere', 'lumiere', 'La lanterne éclaire la citerne. Au fond de la cuve, quelque chose brille…')
  };
  /* Toucher l’endroit suffit quand l’objet est dans le sac */
  const avec = (cle, sinon) => () => { const id = cle.split(' ')[2]; if (E.a(id)) { USAGES[cle](); E.dessiner(); } else { U.sound('pop'); E.dire(sinon); } };

  /* ---------- Ce qui peut avancer maintenant : [lieu, zone, condition, conseil] ---------- */
  const ACTIONS = [
    ['quai', 'geant', () => tout() && !FAIT('parti'), 'Les quatre pièces sont en place. Au port, touche le géant pour le réveiller !'],
    ['atelier', 'automate', () => E.a('jeton') && !FAIT('reveil'), 'À l’atelier, il y a un automate à jeton. Essaie le tien !'],
    ['atelier', 'automate', () => FAIT('reveil') && !FAIT('tuyaux'), 'À l’atelier, Madame Hasard est réveillée. C’est elle qui garde la voix du géant.'],
    ['atelier', 'armoire', () => E.a('cle') && !FAIT('ouverte'), 'Ta clé pourrait ouvrir l’armoire de fer, à l’atelier.'],
    ['citerne', 'noir', () => E.a('lanterne') && !FAIT('lumiere'), 'Avec ta lanterne, on peut explorer la citerne.'],
    ['citerne', 'sonar', () => FAIT('lumiere') && !FAIT('bouees'), 'Dans la citerne, le sonar fait bip. Va voir ce qu’il a repéré.'],
    ['citerne', 'vannes', () => FAIT('bouees') && !FAIT('remplir'), 'Dans la citerne, ouvre les vannes pour faire remonter le cœur.'],
    ['phare', 'treuil', () => E.a('manivelle') && !FAIT('descendu'), 'Ta manivelle va sur le treuil du phare.'],
    ['phare', 'cage', () => FAIT('descendu') && !FAIT('polir'), 'Au phare, l’œil du géant est à portée de main. Occupe-toi de lui.'],
    ['fonderie', 'four', () => E.a('charbon') && !FAIT('feu'), 'Ton charbon peut rallumer le four de la fonderie.'],
    ['fonderie', 'scie', () => !FAIT('coupe'), 'À la fonderie, la scie est prête : il faut couper les blocs pour les doigts.'],
    ['fonderie', 'table', () => E.a('petitemain') && !FAIT('modele'), 'Pose la petite main sur la table à mouler, à la fonderie.'],
    ['fonderie', 'creuset', () => FAIT('feu') && FAIT('modele') && FAIT('coupe') && !FAIT('coulee'), 'À la fonderie, tout est prêt : touche le creuset pour couler la main !'],
    ['mer', 'bete', () => !FAIT('rencontre'), 'La créature est juste devant. Touche-la pour avancer.'],
    ['mer', 'geant', () => FAIT('rencontre') && !FAIT('rendu'), 'Touche le géant : il attend ta décision.']
  ];
  E.actif = (l, z) => ACTIONS.some(a => a[0] === l && a[1] === z && a[2]());
  const ici = () => E.etat().lieu, utile = l => ACTIONS.some(a => a[0] === l && a[2]());
  const perdu = id => !E.etat().vus['o-' + id] && (id !== 'petitemain' || FAIT('ouverte')) && (id !== 'charbon' || FAIT('lumiere'));
  function conseil() {
    const a = ACTIONS.find(a => a[0] === ici() && a[2]()) || ACTIONS.find(a => a[2]() && !(a[1] === 'scie')) ; if (a) return `Boulon : « ${a[3]} »`;
    const o = Object.keys(OBJETS).filter(perdu), p = o.find(i => OBJETS[i][1] === ici()) || o[0]; if (p) return `Boulon : « Ouvre l’œil : ${OBJETS[p][2]}. »`;
    const b = ACTIONS.find(a => a[2]()); return b ? `Boulon : « ${b[3]} »` : 'Boulon : « Continue, on y est presque ! »';
  }

  /* ---------- Bandeau : les quatre pièces, puis les cinq lieux ---------- */
  const LIEUX = { quai: 'Le port', atelier: 'L’atelier', fonderie: 'La fonderie', citerne: 'La citerne', phare: 'Le phare' };
  const va = l => () => { if (!E.occupe() && l !== ici()) E.aller(l); };
  let signe = '';
  const bandeau = (el, S) => {
    if (!el) return; const mer = S.lieu === 'mer', s = [S.lieu, S.objets.join(), Object.keys(S.faits).join()].join('|'); let q = el.parentNode.querySelector('.quete'), n = el.parentNode.querySelector('.lieux'); if (q && s === signe) return; signe = s;
    if (!q) { q = h('button', { class: 'quete', type: 'button', onclick: () => { if (!E.occupe()) mission(); } }); el.before(q); n = h('nav', { class: 'lieux', 'aria-label': 'Les lieux' }); el.parentNode.append(n); }
    q.setAttribute('aria-label', `Pièces du géant : ${posees().length} sur 4. Voir la mission`); q.replaceChildren(...Object.entries(PIECES).map(([id, p]) => { const o = E.posee(id); return h('span', { class: o ? 'ok' : '', title: p[0] + (o ? ' : en place' : ' : ' + p[1]) }, img(p[2])); }));
    el.hidden = n.hidden = mer; n.replaceChildren(...Object.entries(LIEUX).map(([l, nom]) => h('button', { type: 'button', class: utile(l) && l !== S.lieu ? 'utile' : '', 'aria-current': String(l === S.lieu), onclick: va(l) }, nom)));
  };
  const mission = () => E.fenetre('Ta mission', 'Réveiller le géant avant l’arrivée de la créature', h('div', { class: 'corps' }, h('p', { class: 'consigne' }, 'Il manque quatre pièces au géant. Chacune est dans un lieu différent. Fouille partout, ramasse les objets cachés : ils t’aideront à les atteindre. Tu peux commencer où tu veux.'),
    h('div', { class: 'mission' }, ...Object.entries(PIECES).map(([id, p]) => h('button', { type: 'button', class: E.posee(id) ? 'ok' : '', onclick: () => { E.fermer(); if (ici() !== 'mer') va(p[3])(); } }, img(p[2]), h('b', {}, p[0]), h('span', {}, E.posee(id) ? 'en place !' : p[1])))), h('p', { class: 'petit' }, 'Un contour qui brille montre où tu peux avancer. Si tu es bloqué, demande conseil à Boulon, le petit robot.'), h('div', { class: 'ligne' }, bouton('Revoir l’histoire', () => { E.fermer(); intro(); }, 'clair'), bouton('C’est parti !', E.fermer))), 'e-mission');
  /* L’objectif en images, au début de la partie ou quand on le redemande */
  const intro = async () => { if (E.occupe()) return; await E.cine({ id: 'intro' }); E.finMusique(); E.dessiner(); mission(); };

  /* ---------- Curiosités ---------- */
  const FICHES = {
    galilee: ['Galilée', '1564 – 1642 · savant italien', 'galilee', 'En 1638, il se demande pourquoi les géants des contes ne peuvent pas exister. Si on agrandit un homme 10 fois, ses os deviennent 100 fois plus solides (une aire), mais il pèse 1 000 fois plus (un volume) : ses jambes casseraient ! Notre géant, lui, est creux.', 'Agrandissements, aires et volumes'],
    pascal: ['Blaise Pascal', '1623 – 1662 · mathématicien et physicien français', 'pascal', 'En 1654, dans ses lettres à Pierre de Fermat, il cherche comment partager l’argent d’un jeu de hasard interrompu. C’est le début du calcul des probabilités. À 19 ans, il avait déjà inventé une machine à calculer pour aider son père.', 'Probabilités'],
    colosse: ['Le colosse de Rhodes', 'Statue de bronze, Grèce, vers 280 avant J.-C.', 'colosse', 'Cette statue du dieu Hélios mesurait plus de 30 m de haut, presque autant que la statue de la Liberté sans son socle. C’était l’une des Sept Merveilles du monde. Un tremblement de terre l’a renversée une soixantaine d’années plus tard. (Gravure imaginée bien après.)', 'Un géant de métal, à l’entrée d’un port'],
    fresnel: ['La lentille de phare', 'Invention d’Augustin Fresnel, vers 1822', 'fresnel', 'Une loupe assez grande pour un phare serait bien trop lourde. L’ingénieur français Augustin Fresnel a l’idée de la découper en anneaux de verre minces. La lumière se voit alors à plus de 30 km. Cette gravure montre un appareil qui tourne sur lui-même.', 'Une invention pour les bateaux']
  };
  const TF = Object.keys(FICHES).length, nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length;
  const fiche = id => () => { const [nom, sur, i, t, lien] = FICHES[id]; U.sound('pop'); if (!E.a('f-' + id)) E.etat().objets.push('f-' + id); E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, img(i, '', nom), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbF()} sur ${TF}.`); };
  const journal = () => { U.sound('pop'); const t = '<p>« 12 mars. Après la tempête, j’ai trouvé sur la plage une grosse pierre ronde. Elle est tiède, et elle bat doucement.</p><p>Elle fera un cœur parfait pour mon géant. »</p>'; E.noter('journal', 'Le journal de l’inventrice', t); E.fenetre('Le journal de l’inventrice', 'Une page cornée', h('div', { class: 'corps' }, div(t, 'page-journal'), h('p', { class: 'consigne' }, 'Une pierre qui bat ? C’est étrange…'), bouton('Refermer', E.fermer))); };
  const longuevue = () => { U.sound('pop'); E.bruitage('appel'); E.fenetre('Dans la longue-vue', 'Au large de Port-Brume', h('div', { class: 'corps' }, h('div', { class: 'hublot rond', style: '--flou:5px' }, img('approche', '', 'Une forme floue dans la brume')), h('p', { class: 'consigne' }, 'Une forme immense glisse dans la brume. Elle pousse un long cri, grave et doux. On dirait qu’elle appelle quelqu’un.'), bouton('Reposer la longue-vue', E.fermer))); };
  const orgue = () => { if (U.muted) return E.dire('Le son est coupé : remets-le avec le bouton du haut-parleur pour écouter.'); const oui = E.musique('orgue', ORGUE); E.dessiner(); E.dire(oui ? 'L’orgue de Barbarie joue « My Bonnie », une vieille chanson de marins. Touche encore pour l’arrêter.' : 'L’orgue se tait.'); };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [['Identités', 'Identités remarquables', ['verres', 'polir'], [['Factoriser', `<p>On lit l’égalité dans l’autre sens : ${x}² − 64 = (${x} + 8)(${x} − 8).</p>`]]], ['Probabilités', 'Probabilités', ['roue', 'tuyaux'], []], ['Solides', 'Sections, agrandissements et réductions', ['coupe', 'coulee'], [['Volume d’une boule', `<p>${V('V')} = ${frac(4, 3)} × π × ${V('r')}³</p>`]]], ['Vitesses, débits', 'Grandeurs composées', ['bouees', 'remplir'], [['Changer d’unité', '<p>36 km/h = 36 000 m en 3 600 s = 10 m/s.</p>']]]];
  const cours = () => { let n = Math.max(0, ['phare', 'atelier', 'fonderie', 'citerne'].indexOf(ici())); const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), bloc = (t, c) => h('div', { class: 'bloc' }, h('b', {}, t), h('div', { html: c })), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return bloc(e.partie, e.rappel); }), ...COURS[n][3].map(q => bloc(...q))); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', '', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  const dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const ouvre = id => () => E.ouvrir(id);
  const reveiller = async () => { if (!tout()) { U.sound('pop'); return E.dire(`Le géant dort. Il lui manque ${reste() === 4 ? 'un œil, une main, une voix et un cœur' : `encore : ${Object.keys(PIECES).filter(i => !E.posee(i)).map(i => PIECES[i][0].toLowerCase()).join(', ')}`}.`); } E.marquer('parti'); await E.cine({ id: 'eveil' }); E.aller('mer', true); E.bruitage('appel'); E.dire('Boulon : « Le géant t’a pris sur son épaule et il entre dans la mer. La voilà ! Touche la créature pour avancer. »'); };
  const PAROLE = {
    quai: () => E.etat().joue < 5 ? 'Boulon : « Voilà le géant ! Il dort depuis cent ans. Fouille bien le port, il y a des choses à ramasser. »' : conseil(),
    atelier: () => FAIT('reveil') ? conseil() : 'L’atelier de l’inventrice du géant. ' + conseil(), fonderie: () => FAIT('feu') ? conseil() : 'La fonderie. Le four est éteint, mais la scie fonctionne. ' + conseil(),
    citerne: () => FAIT('lumiere') ? conseil() : 'Il fait noir ! Dans le fond, on entend un bip… et un battement.', phare: () => FAIT('descendu') ? conseil() : 'Tout en haut du phare. Une cage est suspendue au plafond, avec un grand œil dedans ! ' + conseil(), mer: conseil
  };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch${num}` });

  E.demarrer({
    id: '3e-p4-geant', titre: 'Le Cœur du géant', sur: 'Escape game de maths · 3e, période 4', minutes: 30, depart: 'quai', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Veilleurs', numero: 'Numéro de nuit', partie: 'Nuit', commencer: 'Commencer', reprendre: 'Reprendre la partie', nouvelle: 'Nouvelle partie', fin: 'terminée', jauge: 'Elle arrive', reserve: 'Temps restant', secours: 'Brume', apres: 'caché par la brume', carnet: 'Notes', but: 'But', bientot: 'Plus que 5 minutes ! Le carnet de cours peut t’aider.', vide: 'Elle est à l’entrée du port ! La brume nous cache encore un peu. Continue !' },
    histoire: ['Cette nuit, une créature immense nage vers Port-Brume. Seul le vieux géant de fer pourrait l’arrêter. Mais il dort depuis cent ans.', 'Il lui manque un œil, une main, une voix et un cœur. Fouille les cinq lieux, retrouve ses quatre pièces, et réveille-le.'],
    affiche: E.affiche, guide: { nom: 'Boulon', img: E.IMG.boulon }, pieces: [], sac: SAC, piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }],
    fond: S => S.lieu === 'mer' ? 'mer' : S.reste <= 300 && S.reste > 0 ? 'urgence' : S.lieu,
    utiliser: (l, z, o) => { const u = USAGES[`${l} ${z} ${o}`]; return u ? u() : false; }, passages: z => z === 'boulon',
    objectif: () => `${ici() === 'mer' ? 'Comprendre ce que veut la créature.' : tout() ? 'Réveiller le géant, au port.' : `Retrouver : ${Object.entries(PIECES).filter(([i]) => !E.posee(i)).map(([, p]) => `${p[0].toLowerCase()} (${p[1]})`).join(', ')}.`} Fiches : ${nbF()} sur ${TF}.`,
    lignes: () => [['Fiches trouvées', `${nbF()} sur ${TF}`]],
    parcours: '<p><b>Déroulement.</b> Quatre pièces à retrouver, dans l’ordre que l’on veut, deux épreuves par pièce : l’œil au phare (identités remarquables), la voix à l’atelier (probabilités), la main à la fonderie (sections, agrandissements), le cœur dans la citerne (vitesses, débits). Puis la rencontre en mer, avec cinq questions courtes.</p><p><b>Objets.</b> Jeton (port) : automate de l’atelier. Clé (port) : armoire de l’atelier, qui contient la petite main. Petite main : table à mouler de la fonderie. Manivelle (fonderie) : treuil du phare. Lanterne (phare) : citerne. Seau de charbon (citerne) : four de la fonderie.</p>',
    lieux: Object.fromEntries([...Object.entries(LIEUX), ['mer', 'En mer']].map(([l, nom]) => [l, { nom, parole: PAROLE[l], decor: () => { if (E.etat()) bandeau(document.querySelector('.hud .pieces'), E.etat()); return E.DECORS[l](); } }])),
    zones: {
      quai: { geant: reveiller, 'o-cle': ramasser('cle'), 'o-jeton': ramasser('jeton'), boulon: dit(conseil), phare: va('phare'), maison: dit('« On dort ! » crie une voix. Une autre ajoute : « Et réveillez ce géant, à la fin ! »'), caisses: dit('Des caisses de sardines. Boulon préfère l’huile que le poisson.'), tonneaux: dit('Deux tonneaux d’huile pour articulations. Marque : « Genou souple ».') },
      atelier: { automate: () => FAIT('reveil') ? E.ouvrir(FAIT('roue') ? 'tuyaux' : 'roue') : avec('atelier automate jeton', 'Madame Hasard, un automate à jeton. Une affichette dit : « Je garde la voix du géant. » Il faudrait un jeton.')(), armoire: () => FAIT('ouverte') ? dit(E.etat().vus['o-petitemain'] ? 'L’armoire est vide.' : 'Il y a une petite main de laiton. Prends-la !')() : avec('atelier armoire cle', 'Une armoire de fer, fermée à clé.')(), 'o-petitemain': ramasser('petitemain'), orgue, journal, fenetre: dit('D’ici, l’inventrice voyait le dos de son géant.'), 't-pascal': fiche('pascal'), 't-galilee': fiche('galilee'), boulon: dit(conseil) },
      fonderie: { four: () => FAIT('feu') ? dit('Le four ronfle. Il fait 1 000 degrés là-dedans !')() : avec('fonderie four charbon', 'Le four est éteint. Il faudrait du charbon.')(), scie: ouvre('coupe'), table: () => FAIT('modele') ? dit(conseil)() : avec('fonderie table petitemain', 'Une table couverte de sable fin. On y pose un modèle pour fabriquer un moule.')(),
        creuset: () => FAIT('coulee') || (FAIT('feu') && FAIT('modele') && FAIT('coupe')) ? E.ouvrir('coulee') : dit(`Pour couler la main, il manque encore : ${[!FAIT('feu') && 'un four allumé', !FAIT('modele') && 'un modèle sur la table', !FAIT('coupe') && 'les blocs coupés à la scie'].filter(Boolean).join(', ')}.`)(), etagere: dit('Des cylindres, des boules, des cônes, des cubes… De quoi fabriquer n’importe quoi.'), 't-colosse': fiche('colosse'), 'o-manivelle': ramasser('manivelle'), boulon: dit(conseil) },
      citerne: { noir: avec('citerne noir lanterne', 'On n’y voit rien du tout ! Il faudrait une lanterne.'), sonar: ouvre('bouees'), vannes: () => FAIT('bouees') ? E.ouvrir('remplir') : dit('Boulon : « Avant de toucher aux vannes, regarde le sonar. Il n’arrête pas de faire bip ! »')(), cuve: dit(() => FAIT('remplir') ? 'La cuve est pleine.' : 'Une lueur rouge bat au fond de la cuve : c’est le cœur du géant ! Trop profond pour l’attraper.'), eau: dit('Plouf. Un poisson te regarde, puis s’en va.'), 'o-charbon': ramasser('charbon'), boulon: dit(conseil) },
      phare: { cage: () => FAIT('descendu') ? E.ouvrir(FAIT('verres') ? 'polir' : 'verres') : dit('L’œil du géant ! Il est bien trop haut. Le treuil, à droite, doit le faire descendre.')(), treuil: () => FAIT('descendu') ? dit('Le treuil a bien travaillé.')() : avec('phare treuil manivelle', 'Un treuil, mais sa manivelle a disparu.')(), lentille: fiche('fresnel'), 't-fresnel': fiche('fresnel'), longuevue, bureau: dit('Le carnet du gardien : « Encore de la brume. Toujours de la brume. J’aurais dû choisir un phare au soleil. »'), 'o-lanterne': ramasser('lanterne'), boulon: dit(conseil) },
      mer: { bete: () => FAIT('rencontre') ? fin() : E.ouvrir('rencontre'), geant: () => FAIT('rencontre') ? fin() : dit('Le géant regarde la créature sans bouger. Son cœur bat de plus en plus fort.')(), boulon: dit(conseil) }
    },
    chapitres: [ch(14, 'Identités remarquables'), ch(15, 'Probabilités'), ch(16, 'Sections, agrandissements et réductions'), ch(17, 'Vitesses et débits')],
    rangs: [
      { si: b => b.reste > 420 && b.err <= 6 && !b.sol, nom: 'Amis du géant', mot: 'vous avez compris avant tout le monde.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Veilleurs de Port-Brume', mot: 'le petit est rentré chez lui.' },
      { si: b => b.reste > 0, nom: 'Gardiens de la brume', mot: 'mission réussie, avec un peu d’aide.' },
      { si: () => true, nom: 'Héros de la dernière minute', mot: 'c’était juste, mais quelle nuit !' }
    ]
  });
  /* Au début d’une partie, l’histoire et l’objectif s’affichent une fois */
  document.addEventListener('click', () => setTimeout(() => { const S = E.etat(); if (S && !S.vus.mission && document.body.classList.contains('jeu') && S.lieu === 'quai') { S.vus.mission = 1; intro(); } }, 0));
})(window.MJ);
