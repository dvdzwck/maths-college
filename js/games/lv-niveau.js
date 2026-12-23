/* Mini-jeu « Jusqu'où monte le liquide ? » (5e · chapitre 15, parties II et IV) : on verse un volume connu dans une éprouvette (cylindre) ou une cuve (pavé)
   graduée de 1 à 10 cm. Il faut toucher la graduation où le liquide s'arrêtera : hauteur = volume ÷ aire de la base.
   Le liquide monte vraiment après chaque essai. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const O = '#123441', PAS = 27, HAUT = 10 * PAS, BAS = HAUT + 34;
  const it = l => `<span class="fe-var">${l}</span>`;

  /* Récipient gradué : bas du verre en y = BAS ; e : hauteur du liquide en cm */
  function dessin(rond, e, etiq) {
    const x0 = 70, L = rond ? 110 : 120, d = rond ? 0 : 34, k = d * .6, y = BAS - e * PAS, c = x0 + L / 2, ry = 15, t = BAS - HAUT - 14;
    let s = '';
    if (rond) {
      if (e > 0) s += `<path d="M${x0} ${y} V${BAS} A${L / 2} ${ry} 0 0 0 ${x0 + L} ${BAS} V${y} Z" fill="#ff9a3c"/><ellipse cx="${c}" cy="${y}" rx="${L / 2}" ry="${ry}" fill="#ffc78a"/>`;
      s += `<path d="M${x0} ${t} V${BAS} A${L / 2} ${ry} 0 0 0 ${x0 + L} ${BAS} V${t}" fill="none" stroke="${O}" stroke-width="4"/><path d="M${x0} ${BAS} A${L / 2} ${ry} 0 0 1 ${x0 + L} ${BAS}" fill="none" stroke="#7d95a0" stroke-width="2" stroke-dasharray="6 5"/><ellipse cx="${c}" cy="${t}" rx="${L / 2}" ry="${ry}" fill="none" stroke="${O}" stroke-width="4"/>`;
    } else {
      if (e > 0) s += `<path d="M${x0} ${y} H${x0 + L} V${BAS} H${x0} Z" fill="#3fc1e0"/><path d="M${x0 + L} ${BAS} l${d} ${-k} V${y - k} l${-d} ${k} Z" fill="#2aa5c6"/><path d="M${x0} ${y} l${d} ${-k} h${L} l${-d} ${k} Z" fill="#8fe3f3"/>`;
      s += `<path d="M${x0} ${BAS} l${d} ${-k} h${L} M${x0 + d} ${BAS - k} V${t - k}" fill="none" stroke="#7d95a0" stroke-width="2" stroke-dasharray="6 5"/><path d="M${x0} ${t} V${BAS} H${x0 + L} V${t} Z M${x0 + L} ${BAS} l${d} ${-k} V${t - k} l${-d} ${k} M${x0} ${t} l${d} ${-k} h${L}" fill="none" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    }
    for (let i = 1; i <= 10; i++) { const Y = BAS - i * PAS; s += `<path d="M${x0 - 12} ${Y} h${i % 5 ? 24 : 34}" stroke="${O}" stroke-width="3"/><text x="${x0 - 20}" y="${Y + 6}" text-anchor="end" class="lv-grad">${i}</text>`; }
    s += `<text x="${x0 - 20}" y="${BAS + 6}" text-anchor="end" class="lv-grad">0</text><text x="${x0 - 14}" y="${t - 4}" text-anchor="end" class="lv-grad">cm</text>`;
    s += `<text x="${c + d / 2}" y="${BAS + 38}" text-anchor="middle" class="lv-cote" font-size="17" fill="#c2321f">${etiq}</text>`;
    return s;
  }

  /* Questions : { rond, e (hauteur cherchée), base (étiquette), liquide, calc, V(h) : volume pour une hauteur h, aide } */
  function questions() {
    const { m, pi, convertir } = MJ.Vol;
    const parAire = rond => { const A = pick(rond ? [10, 20, 25, 30, 50] : [12, 20, 30, 40, 50]), e = rand(3, 9); return { rond, e, base: `base : ${A} cm²`, liquide: m(A * e, 'cm³'), calc: `${A * e} ÷ ${A} = ${e} cm.`, V: k => m(A * k, 'cm³'), aide: `Chaque centimètre de hauteur contient ${A} cm³.` }; };
    const parPi = () => { const r = pick([2, 3, 4, 5, 10]), e = rand(2, 9), k = r * r; return { rond: true, e, base: `rayon : ${r} cm`, liquide: `${pi(k * e)} cm³`, calc: `aire de la base π × ${r} × ${r} = ${pi(k)} cm², et ${k * e} ÷ ${k} = ${e} cm.`, V: x => `${pi(k * x)} cm³`, aide: `Aire de la base : π × ${r} × ${r} = ${pi(k)} cm².` }; };
    const parDim = () => { const [a, b] = pick([[5, 4], [6, 5], [10, 3], [5, 2], [10, 4], [8, 5]]), e = rand(3, 9), A = a * b; return { rond: false, e, base: `base : ${a} cm sur ${b} cm`, liquide: m(A * e, 'cm³'), calc: `aire de la base ${a} × ${b} = ${A} cm², et ${A * e} ÷ ${A} = ${e} cm.`, V: x => m(A * x, 'cm³'), aide: `Une couche de 1 cm de haut contient ${a} × ${b} = ${A} cm³.` }; };
    const parUnite = rond => { const [A, e, u] = pick([[50, 6, 'cL'], [100, 7, 'cL'], [100, 5, 'L'], [200, 5, 'L'], [150, 8, 'L'], [50, 4, 'cL'], [30, 5, 'mL'], [20, 8, 'mL'], [250, 8, 'L']]), V = A * e, t = m(convertir(V, 'cm³', u), u); return { rond, e, base: `base : ${A} cm²`, liquide: t, calc: `${t} = ${m(V, 'cm³')}, et ${m(V, '').trim()} ÷ ${A} = ${e} cm.`, V: x => m(A * x, 'cm³'), aide: `Convertis d’abord : ${t} = ${m(V, 'cm³')}.` }; };
    return shuffle([parAire(true), parAire(false), parPi(), parPi(), parPi(), parDim(), parDim(), parUnite(true)]);
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], anim = 0;
    const jeu = MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'lv-stage', serie: 8, titre: 'Jusqu’où monte le liquide ?', bouton: '🧪 Verser !', titreFin: 'Tout est bien dosé !', unite: ['niveau trouvé', 'niveaux trouvés'],
      regles: ['On verse un liquide dans une éprouvette ou une cuve graduée en centimètres. <strong>Touche la graduation</strong> où il va s’arrêter.', `Le volume, c’est l’aire de la base × la hauteur. Pour une éprouvette ronde, la base est un disque d’aire π × ${it('r')} × ${it('r')}.`],
      tour(api) {
        cancelAnimationFrame(anim);
        if (!sac.length) sac = questions();
        const q = sac.pop(), g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), zones = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', `0 -8 240 ${BAS + 54}`); svg.setAttribute('class', 'lv-eprouvette'); svg.append(g, zones);
        let essais = 0, fait = false, occupe = false;
        const peindre = e => { g.innerHTML = dessin(q.rond, e, q.base); };
        /* Le liquide monte jusqu'à e, puis on appelle suite */
        function monter(e, suite) {
          occupe = true;
          const t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 250 + e * 70;
          (function pas(t) { const k = Math.min(1, Math.max(0, t - t0) / D); peindre(e * k); if (k < 1) { if (svg.isConnected) anim = requestAnimationFrame(pas); } else { occupe = false; suite(); } })(t0);
        }
        function choisir(n) {
          if (fait || occupe || api.fini()) return;
          if (n === q.e) { fait = true; svg.classList.add('lv-off'); return monter(q.e, () => { api.bon(q.calc); api.continuer(); }); }
          if (!essais++) return monter(n, () => api.essai(`Jusqu’à ${n} cm, il y aurait ${q.V(n)} : c’est ${n > q.e ? 'trop' : 'pas assez'}. ${q.aide}`));
          fait = true; svg.classList.add('lv-off'); monter(q.e, () => { api.faux(`Le liquide monte à ${q.e} cm : ${q.calc}`); api.continuer(); });
        }
        peindre(0);
        for (let i = 1; i <= 10; i++) {
          const z = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          Object.entries({ x: 4, y: BAS - i * PAS - PAS / 2, width: 232, height: PAS, rx: 6, class: 'lv-cran', tabindex: 0, role: 'button', 'aria-label': `${i} cm` }).forEach(([k, v]) => z.setAttribute(k, v));
          z.addEventListener('click', () => choisir(i));
          z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(i); } });
          zones.append(z);
        }
        api.stage.replaceChildren(
          h('div', { class: 'lv-ordre' }, h('img', { src: q.rond ? art.img.tube : art.img.goutte, alt: '' }), h('span', {}, 'On verse ', h('strong', {}, q.liquide), q.rond ? ' dans cette éprouvette (' : ' dans cette cuve (', h('strong', {}, q.base), ').')),
          h('p', { class: 'lv-aide' }, 'Touche la graduation où le liquide s’arrête.'), svg);
      }
    });
    return () => { cancelAnimationFrame(anim); jeu(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['lv-niveau'] = mount;
})(window.MJ);
