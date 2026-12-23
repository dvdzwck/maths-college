/* Mini-jeu « Le plan de vol » (5e · calculer avec les décimaux, partie II : traduire par une expression).
   Une situation, une phrase ou un programme de calcul : l'élève compose l'expression avec des étiquettes (nombres, signes, parenthèses).
   Toute expression qui dit le même calcul est acceptée. Jeu de réflexion : 8 plans de vol, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { fr, euro, lire, ecr, verifier, detail } = MJ.Aero;

  /* { t : énoncé (HTML), e : expression attendue, u : unité } */
  const GENS = [
    () => { const [n, a, k, m] = pick([[4.5, 1.5, 3, 2], [2.5, 0.5, 4, 5], [6.5, 3.5, 2, 7]]); return { t: `Programme : choisir ${fr(n)} ; ajouter ${fr(a)} ; multiplier par ${k} ; soustraire ${m}.`, e: `(${fr(n)} + ${fr(a)}) × ${k} − ${m}` }; },
    () => { const [n, k, a, d] = pick([[5, 3, 9, 4], [4, 6, 1, 5], [7, 2, 10, 6]]); return { t: `Programme : choisir ${n} ; multiplier par ${k} ; ajouter ${a} ; diviser le résultat par ${d}.`, e: `(${n} × ${k} + ${a}) ÷ ${d}` }; },
    () => { const [k, a, b] = pick([[6, 2.5, 1.5], [4, 3.5, 0.5], [7, 1.2, 0.8]]); return { t: `Le produit de ${k} par la somme de ${fr(a)} et ${fr(b)}.`, e: `${k} × (${fr(a)} + ${fr(b)})` }; },
    () => { const [a, b, c] = pick([[100, 45, 9], [50, 24, 6], [80, 35, 7]]); return { t: `La différence entre ${a} et le quotient de ${b} par ${c}.`, e: `${a} − ${b} ÷ ${c}` }; },
    () => { const [a, b, c] = pick([[13, 7, 4], [16, 8, 6], [21, 9, 5]]); return { t: `Le quotient de la somme de ${a} et ${b} par ${c}.`, e: `(${a} + ${b}) ÷ ${c}` }; },
    () => { const [n, p, c, b] = pick([[3, 2.4, 4.8, 20], [2, 3.5, 5, 20], [4, 1.5, 2.5, 10]]); return { t: `Sami achète ${n} jus à ${euro(p)} et un sandwich à ${euro(c)}. Il paie avec un billet de ${b} €. Combien lui rend-on ?`, e: `${b} − (${n} × ${fr(p)} + ${fr(c)})`, u: '€' }; },
    () => { const [n, a, b] = pick([[4, 12.5, 7.5], [6, 8.5, 1.5], [3, 15.5, 4.5]]); return { t: `Chacun des ${n} passagers a une valise de ${fr(a)} kg et un sac de ${fr(b)} kg. Quelle est la masse totale ?`, e: `${n} × (${fr(a)} + ${fr(b)})`, u: 'kg' }; },
    () => { const [a, p, c, q] = pick([[2, 9.5, 3, 6], [4, 7.5, 5, 3], [2, 8.5, 6, 4]]); return { t: `La famille Martin prend la navette : ${a} billets adulte à ${euro(p)} et ${c} billets enfant à ${euro(q)}. Quel est le prix total ?`, e: `${a} × ${fr(p)} + ${c} × ${fr(q)}`, u: '€' }; },
    () => { const [k, n, r, d] = pick([[180, 12, 5, 4], [100, 20, 3, 8], [90, 15, 2, 6]]); return { t: `Un avion de ${k} places a ${n} rangées vides de ${r} sièges. Les autres passagers montent en ${d} groupes égaux. Combien de personnes par groupe ?`, e: `(${k} − ${n} × ${r}) ÷ ${d}`, u: 'personnes' }; },
    () => { const [a, b, c] = pick([[8, 5, 1.2], [6, 10, 0.4], [7, 4, 1.5]]); return { t: `La somme de ${a} et du produit de ${b} par ${fr(c)}.`, e: `${a} + ${b} × ${fr(c)}` }; }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'av-stage', titre: 'Le plan de vol', bouton: '🗺️ Préparer le vol', titreFin: 'Tous les vols sont partis !',
      consigne: 'Compose le calcul en une seule ligne.', unite: ['plan de vol exact', 'plans de vol exacts'],
      regles: ['Pour décoller, le pilote a besoin d’<strong>une seule expression</strong>. Touche les étiquettes dans l’ordre pour la composer.', 'Ajoute des <strong>parenthèses</strong> seulement si un calcul doit être fait avant une multiplication, une division ou une soustraction.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const { t, e, u } = sac.pop()(), L = [];
        let essais = 0, fait = false;
        const ligne = h('div', { class: 'av-ligne', 'aria-live': 'polite' }), avion = h('img', { class: 'av-decolle', src: art.img.avionVert, alt: '' });
        const nbs = shuffle(e.match(/\d+(?:,\d+)?/g)).map(x => etiquette(x, true));
        const ops = ['+', '−', '×', '÷', '(', ')'].map(x => etiquette(x, false));
        function etiquette(x, unique) {
          const b = h('button', { class: 'av-etiq ' + (unique ? 'av-enb' : 'av-eop'), type: 'button' }, x);
          b.addEventListener('click', () => { if (fait || b.disabled || L.length > 22) return; L.push({ x, b: unique ? b : null }); if (unique) b.disabled = true; sound('pop'); montrer(); });
          return b;
        }
        function montrer() { ligne.innerHTML = ''; ligne.append(...(L.length ? L.map(p => h('span', { class: /\d/.test(p.x) ? 'av-nb' : 'av-op' }, p.x)) : [h('span', { class: 'av-vide' }, 'Ton calcul s’écrit ici')])); }
        const enlever = () => { const p = L.pop(); if (p && p.b) p.b.disabled = false; };
        const effacer = h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (fait) return; enlever(); montrer(); } }, '⌫ Effacer');
        const vider = h('button', { class: 'btn ghost', type: 'button', onclick: () => { if (fait) return; while (L.length) enlever(); montrer(); } }, 'Tout effacer');
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          if (!L.length) { api.info.textContent = 'Compose d’abord le calcul avec les étiquettes.'; return; }
          const r = verifier(L.map(p => p.x).join(' '), e);
          if (!r.ok && !essais++) { api.essai(r.msg); return; }
          fait = true; [effacer, vider, valider].forEach(b => { b.disabled = true; });
          const propre = r.ok ? ecr(lire(L.map(p => p.x).join(' '))) : e, fin = `${detail(propre).slice(0, -1)}${u ? ' ' + u : ''}.`;
          ligne.innerHTML = ''; ligne.append(h('span', { class: 'av-nb' }, propre)); ligne.classList.add(r.ok ? 'av-juste' : 'av-corrige');
          if (r.ok) { avion.classList.add('av-parti'); api.bon(fin); } else api.faux(`Le bon plan de vol : ${fin}`);
          bas.remove(); api.continuer();
        } }, '🛫 Décoller');
        const bas = h('div', { class: 'av-bas' }, effacer, vider, valider);

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'av-brief' }, h('img', { src: art.img.hotesse, alt: '' }), h('p', { html: t })),
          ligne, h('div', { class: 'av-etiqs' }, nbs), h('div', { class: 'av-etiqs' }, ops), bas, h('div', { class: 'av-envol', 'aria-hidden': 'true' }, avion));
        montrer();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['av-plan'] = mount;
  MJ.GAMES['av-plan'].GENS = GENS;   // pour les vérifications
})(window.MJ);
