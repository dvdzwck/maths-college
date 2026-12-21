/* Mini-jeu « La fabrique de polygones » (3e · Scratch, partie III : la boucle et les polygones réguliers).
   Une commande arrive à la fabrique (un hexagone de côté 50, un polygone dont le robot tourne de 40°…) :
   l’élève complète les cases du script « répéter … fois : avancer de … ; tourner ↻ de … », puis lance le crayon-robot.
   Le tracé s’anime : la figure se referme-t-elle ? Est-ce le bon polygone ?
   Certaines commandes donnent déjà une case ; d’autres demandent de corriger le script d’un apprenti (l’erreur d’Inès).
   Jeu de réflexion : 8 commandes, sans limite de temps. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const PRENOMS = ['Inès', 'Hugo', 'Léa', 'Nolan', 'Jade', 'Yanis', 'Chloé', 'Adam'];

  function commande(k) {
    const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), L = n >= 9 ? pick([20, 30]) : pick([40, 50, 60]);
    const type = k <= 3 ? 'tout' : pick(['tout', 'angle', 'cotes', 'erreur', 'erreur']);
    const S = MJ.Scr;
    if (type === 'angle') return { n, L, titre: `Un polygone régulier de côté ${L} pas : à chaque sommet, le robot tourne de ${360 / n}°.`, fixe: { a: 360 / n }, type };
    if (type === 'cotes') return { n, L, titre: `Un ${S.nomPoly(n)} de côté ${L} pas.`, fixe: { n }, type };
    if (type === 'erreur') {
      const nom = pick(PRENOMS), faux = n === 3 ? 60 : n === 4 ? pick([45, 60]) : pick([180 - 360 / n, 360 / n + 10, 90]);
      return { n, L, titre: `${nom} voulait un ${S.nomPoly(n)} de côté ${L} pas, mais la figure obtenue n’est pas la bonne. Corrige le script.`, pre: { n, L, a: faux }, type };
    }
    return { n, L, titre: `Un ${S.nomPoly(n)} de côté ${L} pas.`, type };
  }

  function mount(root, { art, scoreId, backHref }) {
    const S = MJ.Scr;
    let k = 0;
    return MJ.Robot.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ro-poly', titre: 'La fabrique de polygones', bouton: '✏️ Ouvrir la fabrique',
      consigne: 'Complète le script, puis lance le crayon-robot.', unite: ['commande réussie', 'commandes réussies'],
      regles: ['Pour un polygone régulier à <i class="ro-var">n</i> côtés : <strong>répéter <i class="ro-var">n</i> fois</strong> « avancer, tourner », et tourner à chaque sommet de <strong>360 ÷ <i class="ro-var">n</i></strong> degrés.',
        'Attention : le robot tourne de l’angle <strong>extérieur</strong>. Pour un triangle équilatéral, c’est 120°, pas 60° !'],
      tour(api) {
        k++;
        const Q = commande(k), pre = Q.pre || {}, fixe = Q.fixe || {};
        const champ = (nom, v) => {
          if (fixe[nom] != null) return `<span class="ro-fixe">${S.fr(fixe[nom])}</span>`;
          return `<input class="ro-in" data-c="${nom}" inputmode="numeric" size="3" autocomplete="off" aria-label="${{ n: 'nombre de répétitions', L: 'longueur du côté', a: 'angle' }[nom]}" value="${v != null ? S.fr(v) : ''}">`;
        };
        const html = S.script([{ op: 'stylo' }, { op: 'repeter', n: champ('n', pre.n), corps: [{ op: 'avancer', n: champ('L', pre.L) }, { op: 'droite', a: champ('a', pre.a) }] }]);
        const scr = h('div', { class: 'ro-poly-script', html });
        const champs = [...scr.querySelectorAll('.ro-in')];
        const vue = h('div', { class: 'ro-poly-vue' }, art.img.crayon ? h('img', { class: 'ro-poly-crayon', src: art.img.crayon, alt: '' }) : null, h('p', { class: 'ro-etiq' }, 'Le tracé apparaîtra ici.'));
        const go = h('button', { class: 'btn', type: 'button', html: '✏️ Lancer le crayon' });
        let fait = false;
        const lire = c => { const t = MJ.Scr.nombres(c.value); return t.length === 1 ? t[0] : NaN; };
        const lancer = () => {
          if (fait || api.fini()) return;
          const v = { n: fixe.n, L: fixe.L, a: fixe.a };
          champs.forEach(c => { v[c.dataset.c] = lire(c); });
          if (Object.values(v).some(x => !Number.isFinite(x))) { api.info.textContent = 'Remplis toutes les cases avec un nombre.'; return; }
          if (v.n < 1 || v.n > 40 || !Number.isInteger(v.n)) { api.info.textContent = 'Le nombre de répétitions doit être un entier entre 1 et 40.'; return; }
          if (v.L <= 0 || v.L > 200) { api.info.textContent = 'Choisis une longueur entre 1 et 200 pas.'; return; }
          fait = true; go.disabled = true; champs.forEach(c => { c.readOnly = true; });
          const bl = [{ op: 'repeter', n: v.n, corps: [{ op: 'avancer', n: v.L }, { op: 'droite', a: v.a }] }];
          const E = S.executer(bl, { x: 0, y: 0, d: 90 });
          const xs = E.etats.map(e => e.x), ys = E.etats.map(e => e.y), mg = Math.max(v.L * .5, 20);
          const de = [Math.min(...xs) - mg, Math.max(...xs) + mg, Math.min(...ys) - mg, Math.max(...ys) + mg];
          const larg = Math.max(de[1] - de[0], (de[3] - de[2]) * 1.3);
          vue.innerHTML = S.scene({ de, pas: v.L >= 40 ? 20 : 10, axes: false, lutin: { x: 0, y: 0, d: 90 }, depart: { x: 0, y: 0 }, classe: 'ro-scene-jeu ro-scene-poly', taille: larg / 300, marge: larg / 30, label: 'Le tracé du crayon-robot' });
          const ferme = S.referme(E), bonPoly = ferme && v.n === Q.n && Math.abs(v.a - 360 / Q.n) < 1e-6;
          const bonCote = Math.abs(v.L - Q.L) < 1e-6;
          MJ.Robot.animer(vue.querySelector('svg'), E.etats, {
            vitesse: Math.max(1, v.n / 5),
            fin: () => {
              const expl = `${Q.n} côtés de ${Q.L} pas, et 360 ÷ ${Q.n} = ${360 / Q.n}° à chaque sommet.`;
              if (bonPoly && bonCote) { vue.classList.add('ro-poly-ok'); api.bon(`Un ${S.nomCourt(Q.n)} parfait : ${expl}`); api.plus(1900, () => this.tour(api)); return; }
              let pb;
              if (!ferme) pb = `La figure ne se referme pas : le robot a tourné de ${S.fr(v.n)} × ${S.fr(v.a)} = ${S.fr(v.n * v.a)}° en tout, au lieu d’un tour complet (360°).`;
              else if (!bonPoly) pb = `La figure se referme, mais ce n’est pas un ${S.nomCourt(Q.n)}.`;
              else pb = `C’est bien un ${S.nomCourt(Q.n)}, mais le côté doit mesurer ${Q.L} pas.`;
              if (Math.abs(v.a - (180 - 360 / Q.n)) < 1e-6 && Q.n !== 4) pb += ' Tu as pris l’angle intérieur : le robot tourne de l’angle extérieur.';
              api.faux(`${pb} Il fallait : ${expl}`);
              api.plus(4200, () => this.tour(api));
            }
          });
        };
        go.addEventListener('click', lancer);
        champs.forEach(c => c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); lancer(); } }));
        api.info.innerHTML = Q.type === 'erreur' ? 'Trouve l’erreur et corrige le script.' : 'Complète les cases du script.';
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'ro-commande' }, h('small', {}, `Bon de commande n° ${k}`), h('strong', {}, Q.titre)),
          h('div', { class: 'ro-pil' }, h('div', { class: 'ro-prog-gauche' }, scr, h('div', { class: 'row' }, go)), vue));
        const vide = champs.find(c => !c.value) || champs[0];
        setTimeout(() => vide && vide.focus({ preventScroll: true }), 50);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.polygones = mount;
})(window.MJ);
