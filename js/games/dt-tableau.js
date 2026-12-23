/* Mini-jeu « Le tableau d’enquête » (5e · chapitre 12, partie III) : un nombre est épinglé au tableau de liège. On touche une fiche,
   puis on choisit un diviseur : deux fiches apparaissent, reliées par du fil rouge. Quand une fiche porte un nombre premier, on la tamponne
   « premier ». Tous les chemins mènent à la même décomposition. Série de 6 nombres sans chrono. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const NIV = [[12, 18, 20, 28, 30, 42], [45, 50, 66, 70, 63, 44], [36, 40, 54, 60, 84, 90, 100, 56]];
  const O = '#2a1f1a', LX = 96, LY = 88;

  function mount(root, { art, scoreId, backHref }) {
    const { estPremier } = MJ.Arith, { dev, pourquoiPremier } = MJ.Enq;
    let num = 0, sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dt-stage', serie: 6, titre: 'Le tableau d’enquête', bouton: '📌 Ouvrir l’enquête', titreFin: 'Tableau complet !', unite: ['nombre décomposé sans erreur', 'nombres décomposés sans erreur'],
      regles: ['Décompose le nombre épinglé en <strong>produit de facteurs premiers</strong>. Touche une fiche, puis un de ses diviseurs : le fil rouge relie les deux facteurs.',
        'Quand une fiche porte un nombre premier, tamponne-la <strong>« premier »</strong>. L’enquête est finie quand toutes les fiches du bas sont tamponnées.'],
      tour(api) {
        num++;
        if (num % 2 === 1 || !sac.length) sac = shuffle(NIV[Math.min(2, Math.floor((num - 1) % 6 / 2))]);
        const N = sac.pop(), racine = { n: N };
        let actif = racine, erreurs = 0, fini = false;
        const plan = h('div', { class: 'dt-liege' }), outils = h('div', { class: 'dt-outils' });
        const feuilles = (x, l = []) => { if (x.g) { feuilles(x.g, l); feuilles(x.d, l); } else l.push(x); return l; };
        const prof = x => (x.g ? 1 + Math.max(prof(x.g), prof(x.d)) : 0);

        function dessiner() {
          const F = feuilles(racine); F.forEach((f, i) => { f.x = i * LX + LX / 2; });
          const poser = (x, y) => { x.y = y; if (x.g) { poser(x.g, y + LY); poser(x.d, y + LY); x.x = (x.g.x + x.d.x) / 2; } };
          poser(racine, 34);
          const W = Math.max(F.length * LX, 300), dec = (W - F.length * LX) / 2, H = Math.max(2, prof(racine)) * LY + 96;
          let fils = '', fiches = '';
          (function voir(x) {
            if (x.g) { [x.g, x.d].forEach(c => { fils += `<path d="M${x.x + dec} ${x.y} L${c.x + dec} ${c.y - 4}" stroke="#c9303f" stroke-width="4"/>`; voir(c); }); }
            const l = x.n > 99 ? 66 : 56;
            fiches += `<g class="dt-fiche${x === actif ? ' dt-actif' : ''}${x.p ? ' dt-premier' : ''}${x.g ? ' dt-coupee' : ''}" data-i="${tous.push(x) - 1}" ${x.g || x.p ? '' : `tabindex="0" role="button" aria-label="Fiche ${x.n}"`}>
              <rect x="${x.x + dec - l / 2}" y="${x.y - 4}" width="${l}" height="46" rx="4"/><text x="${x.x + dec}" y="${x.y + 29}" text-anchor="middle">${x.n}</text>
              ${x.p ? `<text class="dt-tampon" x="${x.x + dec}" y="${x.y + 55}" text-anchor="middle">PREMIER</text>` : ''}<circle cx="${x.x + dec}" cy="${x.y - 3}" r="6" fill="#c9303f" stroke="${O}" stroke-width="2"/></g>`;
          })(racine, tous = []);
          plan.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="max-width:${W * 1.25}px">${fils}${fiches}</svg>`;
          plan.querySelectorAll('[role="button"]').forEach(g => {
            const go = () => { if (!fini) { actif = tous[+g.dataset.i]; dessiner(); } };
            g.addEventListener('click', go); g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
          });
          outiller();
        }
        let tous = [];
        function outiller() {
          if (fini) return outils.replaceChildren(h('p', { class: 'dt-bilan', html: `${N} = ${dev(N)}` }));
          const n = actif.n;
          outils.replaceChildren(
            h('p', { class: 'dt-aide', html: `Fiche <strong>${n}</strong> : par quel nombre peut-on la diviser ?` }),
            h('div', { class: 'dt-diviseurs' }, [2, 3, 4, 5, 6, 7, 9, 10, 11].map(d => h('button', { type: 'button', class: 'dt-div', onclick: () => couper(d) }, `÷ ${d}`))),
            h('button', { type: 'button', class: 'dt-tamponner', onclick: tamponner }, `${n} est premier`));
        }
        function erreur(msg) { erreurs++; if (erreurs === 1) api.essai(msg); else { MJ.U.sound('bad'); api.info.innerHTML = `<strong>Attention !</strong> ${msg}`; } }
        function suite() {
          const reste = feuilles(racine).filter(f => !f.p);
          if (reste.length) { if (actif.g || actif.p) actif = actif.g && !actif.g.p ? actif.g : reste[0]; return dessiner(); }
          fini = true; actif = null; dessiner();
          const msg = `${N} = ${dev(N)}.`;
          erreurs > 1 ? api.faux(`${msg} Enquête bouclée, mais avec ${erreurs} erreurs.`) : api.bon(msg);
          api.continuer();
        }
        function couper(d) {
          const n = actif.n;
          if (d === n) return erreur(estPremier(n) ? `${n} ne se divise que par 1 et par lui-même : c’est un nombre premier.` : `${n} ÷ ${n} = 1 : cela ne découpe rien. Cherche un diviseur plus petit.`);
          if (n % d) return erreur(d > n ? `${d} est plus grand que ${n}.` : `${MJ.Enq.critere(n, d)} Donc ${d} n’est pas un diviseur de ${n}.`);
          MJ.U.sound('pop');
          actif.g = { n: d }; actif.d = { n: n / d };
          api.info.innerHTML = `${n} = ${d} × ${n / d}`;
          suite();
        }
        function tamponner() {
          if (!estPremier(actif.n)) return erreur(`${pourquoiPremier(actif.n)}`);
          MJ.U.sound('good'); actif.p = true; api.info.textContent = `${actif.n} est premier : tampon posé !`; suite();
        }
        api.stage.replaceChildren(h('div', { class: 'dt-ordre', html: `Décompose <strong>${N}</strong>` }), plan, outils);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dt-tableau'] = mount;
})(window.MJ);
