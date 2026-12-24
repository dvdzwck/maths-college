/* Mini-jeu « Le chat tricheur » (4e · probabilités, partie III : fréquence et probabilité).
   Le chat du manoir propose un dé, une pièce ou une roue, peut-être truqués. On prévoit d'abord combien de fois l'événement devrait se
   réaliser sur 600 essais, puis on fait de vrais essais : la fréquence se rapproche-t-elle de la probabilité attendue ?
   Douze essais ne suffisent pas pour accuser. Jeu de réflexion : 6 objets. */
(function (MJ) {
  const { h, pick, shuffle, sound, frac } = MJ.U;
  const LOTS = [12, 100, 300], MIN = 300, MAX = 3000;
  /* d : une chance sur d si l'objet est équilibré ; truque : la probabilité si l'objet est truqué */
  const OBJETS = [
    { nom: 'le dé', ev: 'la face 6', d: 6, truque: [.32, .36], emoji: '🎲', un: 'lancer', des: 'lancers' },
    { nom: 'la pièce', ev: 'pile', d: 2, truque: [.3, .7], emoji: '🪙', un: 'lancer', des: 'lancers' },
    { nom: 'la roue à 4 secteurs égaux', ev: 'le secteur vert', d: 4, truque: [.42, .08], emoji: '🎡', un: 'tour', des: 'tours' },
    { nom: 'la roue à 10 secteurs égaux', ev: 'le secteur vert', d: 10, truque: [.25, .3], emoji: '🎡', un: 'tour', des: 'tours' },
    { nom: 'le bocal de 5 bonbons, dont 1 vert', ev: 'le bonbon vert', d: 5, truque: [.38, .04], emoji: '🍬', un: 'tirage', des: 'tirages' }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'mah-stage', titre: 'Le chat tricheur', bouton: '🔎 Surveiller le chat', unite: ['enquête réussie', 'enquêtes réussies'], titreFin: 'Le chat est démasqué\u00a0!',
      consigne: 'Prévois, fais beaucoup d’essais, puis décide.',
      regles: ['Le chat du manoir truque parfois ses jeux. Commence par <strong>prévoir</strong> ce qu’on attend si l’objet est équilibré.', 'Fais ensuite des essais : sur un <strong>grand nombre</strong> d’essais, la fréquence se rapproche de la probabilité. Équilibré ou truqué ?'],
      tour(api) {
        const { courbe } = MJ.Oeufs, { nb } = MJ.Proba, arr = x => nb(Math.round(x * 1000) / 1000);
        if (!file.length) { const V = shuffle([true, true, true, false, false, false]), Q = [...shuffle(OBJETS), pick(OBJETS.slice(0, 2))]; file = V.map((v, i) => ({ T: Q[i], v })); }
        const { T, v } = file.pop(), p = v ? pick(T.truque) : 1 / T.d, attendu = 600 / T.d, pTxt = T.d === 6 ? '≈ 0,167' : `= ${nb(1 / T.d)}`;
        let N = 0, S = 0, essais = 0, fait = false; const points = [];
        const zone = h('div', { class: 'mah-enquete' });
        const rep = shuffle([attendu, 600 - attendu === attendu ? 200 : 600 - attendu, T.d * 10 === attendu ? 30 : T.d * 10, attendu * 2 === 600 ? 100 : attendu / 2]);
        const bts = rep.map((x, j) => h('button', { type: 'button', class: 'fo-rep', onclick: () => {
          if (fait || api.fini() || bts[j].disabled) return;
          bts[j].disabled = true;
          if (x === attendu) { sound('good'); api.info.innerHTML = `<strong>Bien prévu !</strong> 600 ÷ ${T.d} = ${attendu}. Maintenant, fais des essais.`; return enquete(); }
          bts[j].classList.add('fo-mauvais');
          if (!essais++) return api.essai(`Il y a 1 chance sur ${T.d} : calcule 600 ÷ ${T.d}.`);
          api.info.innerHTML = `600 ÷ ${T.d} = ${attendu}. Maintenant, fais des essais.`; enquete();
        } }, nb(x)));
        zone.append(h('p', { class: 'mah-question', html: `Si l’objet est équilibré, P(${T.ev}) = ${frac(1, T.d)}.<br>Sur 600 ${T.des}, combien de fois environ ?` }), h('div', { class: 'fo-choix mah-quatre' }, bts));
        function enquete() {
          const graphe = h('div', { class: 'mah-graphe' }), etat = h('p', { class: 'mah-sortie', 'aria-live': 'polite' }, 'Combien d’essais veux-tu faire ?');
          const tracer = () => { graphe.innerHTML = courbe(points, { droites: [[1 / T.d, `1/${T.d}`, '#b35300']], max: MAX, quoi: `de ${T.des}` }); };
          const lots = LOTS.map(k => h('button', { type: 'button', class: 'fo-rep mah-lot', onclick: () => {
            if (fait || api.fini()) return;
            if (N + k > MAX) { api.info.textContent = 'Le chat est fatigué : à toi de décider maintenant.'; return; }
            for (let i = 1; i <= k; i++) { N++; if (Math.random() < p) S++; if (i % Math.ceil(k / 25) === 0 || i === k) points.push([N, S / N]); }
            sound('pop'); tracer(); verdicts.forEach(b => { b.disabled = false; });
            etat.innerHTML = `${nb(S)} fois ${T.ev} sur ${nb(N)} ${T.des} : fréquence ≈ <b>${arr(S / N)}</b>. On attend ${frac(1, T.d)} ${pTxt}.`;
          } }, `${k} ${T.des}`));
          const verdicts = [[false, '😇 Équilibré'], [true, '😼 Truqué']].map(([x, t]) => { const b = h('button', { type: 'button', class: 'fo-rep mah-verdict', disabled: true, onclick: () => juger(x, b) }, t); return b; });
          function juger(x, b) {
            if (fait || api.fini()) return;
            if (N < MIN) { api.info.innerHTML = `<strong>Pas si vite !</strong> ${N} ${T.des} ne suffisent pas pour conclure : fais-en au moins ${MIN}.`; return; }
            fait = true; lots.forEach(l => { l.disabled = true; }); verdicts.forEach(q => { q.disabled = true; }); verdicts[v ? 1 : 0].classList.add('fo-bon');
            const why = `Sur ${nb(N)} ${T.des}, la fréquence ≈ ${arr(S / N)} est ${v ? 'loin' : 'proche'} de ${frac(1, T.d)} ${pTxt} : l’objet est ${v ? 'très probablement truqué' : 'sans doute équilibré'}.`;
            if (x === v) api.bon(why); else { b.classList.add('fo-mauvais'); api.faux(why); }
            api.continuer();
          }
          tracer();
          zone.replaceChildren(h('div', { class: 'mah-duo' }, graphe, h('div', { class: 'mah-cote' }, h('div', { class: 'mah-ligne mah-lots' }, lots), etat, h('div', { class: 'mah-ligne' }, verdicts), MJ.Manoir.echo(api))));
        }
        api.stage.replaceChildren(h('div', { class: 'mah-ligne' }, h('img', { class: 'mah-perso', src: art.img.chat, alt: 'Le chat du manoir' }), h('p', { class: 'mah-parole' }, h('span', { class: 'mah-emoji', 'aria-hidden': 'true' }, T.emoji), ` « Essaie ${T.nom} ! On regarde si on obtient ${T.ev}. »`)), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mah-tricheur'] = mount;
  Object.assign(mount, { OBJETS });   // pour les vérifications
})(window.MJ);
