/* Mini-jeu « Le jardin de corail » (3e · distributivité, partie IV : double distributivité).
   Le jardin de corail est un grand rectangle de côtés (a + b) et (c + d), découpé en 4 parcelles.
   Glisse (ou touche) l’aire de chaque parcelle dans sa case : chaque terme multiplie chaque terme.
   Quand les 4 parcelles sont justes, le corail fleurit : choisis alors la forme développée réduite.
   Jeu de réflexion : 6 jardins, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { corps, somme, aire } = MJ.Dist;

  const deg = p => (p === 'x²' ? 2 : p === 'x' ? 1 : 0);
  const part = d => ['', 'x', 'x²'][d];
  const mul = ([c1, p1], [c2, p2]) => [c1 * c2, part(deg(p1) + deg(p2))];
  const terme = ([c, p]) => (c < 0 ? '−' : '') + corps(c, p);

  function toit(n) {
    const a = rand(1, 6), b = rand(1, 6);
    if (n < 2) return { haut: [[1, 'x'], [b, '']], gauche: [[1, 'x'], [a, '']] };
    if (n < 4) return { haut: [[pick([1, 2]), 'x'], [b, '']], gauche: [[pick([1, 2, 3]), 'x'], [a, '']] };
    return { haut: [[1, 'x'], [b, '']], gauche: [[pick([1, 2]), 'x'], [-a, '']] };   // un signe −
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Ocean.jeu(root, {
      serie: 6,   // jeu de réflexion : 6 jardins sans chrono
      scoreId, backHref, classe: 'oc-corail', titre: 'Le jardin de corail', bouton: '🪸 Plonger au jardin',
      consigne: 'Place l’aire de chaque parcelle, puis choisis la forme développée réduite.', unite: ['jardin fleuri', 'jardins fleuris'],
      regles: ['Le jardin de corail est un grand rectangle de côtés (a + b) et (c + d), découpé en 4 parcelles.',
        'Glisse (ou touche) l’aire de chaque parcelle dans sa case : <strong>chaque terme multiplie chaque terme</strong>, cela fait 4 produits.',
        'Quand les 4 parcelles sont justes, le corail fleurit : choisis la forme développée réduite.'],
      tour(api) {
        const T = toit(n++);
        const lab = t => (t[0] < 0 ? '−' : '') + corps(t[0], t[1]);
        const vrais = T.gauche.map(g => T.haut.map(hh => mul(g, hh)));
        const texte = `(${somme(T.gauche)})(${somme(T.haut)})`;
        const red = MJ.Dist.reduit(somme(vrais.flat()));
        const mis = [['', ''], ['', '']];
        let fait = false, choisie = null;

        const svgBox = h('div', { class: 'oc-toit' });
        const dessiner = () => {
          svgBox.innerHTML = aire({ haut: T.haut.map(lab), gauche: T.gauche.map(lab), cases: mis.map(l => l.map(t => t || '?')), cible: true, classe: 'oc-aire oc-aire-jeu', larg: [170, 110] });
          cases().forEach(c => {
            const [l, k] = c.dataset.i.split('-').map(Number);
            c.addEventListener('click', () => { if (fait) return; choisie = c; cases().forEach(x => x.classList.toggle('oc-sel', x === c)); });
            if (choisie && choisie.dataset.i === c.dataset.i) { c.classList.add('oc-sel'); choisie = c; }
            if (mis[l][k]) c.classList.add('oc-rempli');
          });
        };
        const cases = () => [...svgBox.querySelectorAll('.oc-case')];
        const poser = (c, t) => {
          if (fait) return;
          const [l, k] = c.dataset.i.split('-').map(Number);
          mis[l][k] = t; sound('pop');
          const vide = cases().find(x => { const [a, b] = x.dataset.i.split('-').map(Number); return !mis[a][b]; });
          choisie = vide || null;
          dessiner();
        };

        // étiquettes : les 4 bonnes aires + 2 pièges (addition au lieu de produit, oubli du carré)
        const bonnes = vrais.flat().map(terme);
        const [gx, ga] = T.gauche, [hx, hb] = T.haut;
        const pieges = [terme([ga[0] + hb[0], '']), terme([gx[0] * hx[0], 'x']), terme([ga[0] * hb[0], 'x']), terme([-ga[0] * hb[0], ''])].filter(t => !bonnes.includes(t));
        const banque = h('div', { class: 'oc-banque' }, shuffle([...bonnes, ...shuffle([...new Set(pieges)]).slice(0, 2)]).map(t => {
          const el = h('span', { class: 'etiquette oc-etiq', tabindex: 0, role: 'button' }, t);
          glisser(el, { cibles: cases, poser: c => poser(c, t), toucher: () => { const c = choisie || cases().find(x => x.classList.contains('oc-case') && !x.classList.contains('oc-rempli')); if (c) poser(c, t); } });
          return el;
        }));

        const valider = h('button', { class: 'btn', type: 'button' }, '🪸 Planter le corail');
        const vider = h('button', { class: 'btn ghost small', type: 'button' }, 'Effacer');
        const zone = h('div', { class: 'oc-suite' });
        vider.addEventListener('click', () => { if (fait) return; mis.forEach(l => l.fill('')); choisie = null; dessiner(); });
        valider.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (mis.flat().some(t => !t)) { api.info.textContent = 'Remplis les 4 parcelles avant de planter.'; return; }
          fait = true; valider.disabled = true; vider.disabled = true; banque.classList.add('off');
          const justes = mis.map((l, i) => l.map((t, k) => t === bonnes[i * 2 + k]));
          const ok = justes.flat().every(Boolean);
          const detail = `${somme(vrais.flat())}`;
          if (!ok) {
            for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) mis[i][k] = bonnes[i * 2 + k];
            dessiner();
            cases().forEach(c => { const [i, k] = c.dataset.i.split('-').map(Number); c.classList.add(justes[i][k] ? 'oc-on' : 'oc-corrige'); });
            api.faux(`Chaque terme multiplie chaque terme : ${texte} = ${detail} = ${red}.`);
            api.plus(3800, () => this.tour(api));
            return;
          }
          cases().forEach(c => c.classList.add('oc-on')); sound('good');
          api.info.innerHTML = `<strong>Le corail fleurit !</strong> ${texte} = ${detail}. Choisis la forme réduite.`;
          const faux = [MJ.Dist.reduit(somme([vrais[0][0], vrais[1][1]])), MJ.Dist.reduit(somme([vrais[0][0], vrais[0][1], vrais[1][1]])), MJ.Dist.reduit(somme([vrais[0][0], [vrais[0][1][0] - vrais[1][0][0], 'x'], vrais[1][1]]))].filter(t => t !== red);
          zone.append(MJ.Ocean.choix([{ html: red, bon: true }, ...[...new Set(faux)].slice(0, 2).map(t => ({ html: t, bon: false }))], bon => {
            if (api.fini()) return;
            if (bon) { api.bon(`${texte} = ${red}.`); api.plus(1500, () => this.tour(api)); }
            else { api.faux(`On regroupe les termes en x : ${detail} = ${red}.`); api.plus(3000, () => this.tour(api)); }
          }));
        });

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'oc-panneau-q' }, h('small', {}, 'Développe et réduis'), h('strong', {}, texte)),
          h('div', { class: 'oc-atelier' }, h('img', { class: 'oc-animal', src: art.img.crabe, alt: '' }), svgBox), banque,
          h('div', { class: 'row', style: 'justify-content:center' }, valider, vider), zone);
        dessiner();
        choisie = cases()[0]; dessiner();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.corail = mount;
})(window.MJ);
