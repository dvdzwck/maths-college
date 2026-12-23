/* Mini-jeu « Les couches de fouilles » (6e · nombres entiers, partie IV : ranger).
   Comme en archéologie, plus un objet est ancien, plus il est enterré profond : l'élève range les objets
   selon leur âge, du plus récent (en haut) au plus ancien (en bas). Série de 6 chantiers, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { ecr } = MJ.Ent;
  const OBJETS = [['piece', 'la pièce'], ['amphore', 'l’amphore'], ['casque', 'le casque'], ['masque', 'le masque'], ['vase', 'le vase'], ['cruche', 'la cruche'], ['collier', 'le collier'], ['couronne', 'la couronne'], ['buste', 'le buste'], ['poterie', 'la poterie']];

  /* Âges qui se ressemblent : 3 050, 3 500, 3 005, 5 030… */
  function ages(nb) {
    const m = rand(1, 5), a = rand(2, 8), b = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== a));
    const L = [m * 1000 + a * 10, m * 1000 + a * 100, m * 1000 + a, m * 1000 + a * 100 + b * 10, m * 1000 + b * 100 + a * 10, (m + 1) * 1000 + a * 10, m * 100 + a * 10, 10000 + m * 100];
    return shuffle([...new Set(L)]).slice(0, nb);
  }

  function mount(root, { art, scoreId, backHref }) {
    let k = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'mu-stage', titre: 'Les couches de fouilles', bouton: '🖌️ Ouvrir le chantier', unite: ['chantier bien rangé', 'chantiers bien rangés'], titreFin: 'Le chantier est rangé !',
      consigne: 'Glisse chaque objet dans sa couche : le plus récent en haut, le plus ancien en bas.',
      regles: ['Plus un objet est <strong>ancien</strong>, plus il est enterré <strong>profond</strong>. Replace les objets dans la terre selon leur âge : le plus petit nombre d’années en haut, le plus grand en bas.',
        'Glisse un objet dans une couche, ou touche l’objet puis la couche. Tu as deux essais.'],
      tour(api) {
        const nb = k++ % 6 < 2 ? 4 : 5, A = ages(nb), O = shuffle(OBJETS).slice(0, nb).map(([img, nom], i) => ({ img, nom, age: A[i] })), S = O.slice().sort((a, b) => a.age - b.age);
        let essais = 0, fini = false, choisi = null;
        const place = Array(nb).fill(null);
        const reserve = h('div', { class: 'mu-reserve' }), go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider les couches');
        const couches = place.map((_, i) => h('div', { class: `mu-couche mu-strate${i}`, role: 'button', tabindex: 0, 'aria-label': `Couche ${i + 1} sur ${nb}` }));
        O.forEach(o => {
          o.el = h('div', { class: 'mu-objet', role: 'button', tabindex: 0 }, h('img', { src: art.img[o.img], alt: o.nom }), h('b', {}, `${ecr(o.age)} ans`));
          glisser(o.el, { cibles: () => [...couches, reserve], poser: c => poser(o, couches.indexOf(c)), toucher: () => { if (fini) return; if (choisi && choisi !== o && place.includes(o)) return poser(choisi, place.indexOf(o)); choisir(choisi === o ? null : o); } });
        });
        function choisir(o) { choisi = o; O.forEach(x => x.el.classList.toggle('mu-choisi', x === o)); }
        function poser(o, i) {   // i = −1 : retour à la réserve ; un objet déjà en place échange sa place
          if (fini) return;
          const avant = place.indexOf(o);
          if (avant >= 0) place[avant] = null;
          if (i >= 0) { if (place[i] && avant >= 0) place[avant] = place[i]; place[i] = o; }
          choisir(null); sound('pop'); voir();
        }
        couches.forEach((c, i) => {
          c.addEventListener('click', e => { if (choisi && !e.target.closest('.mu-objet')) poser(choisi, i); });
          c.addEventListener('keydown', e => { if (e.target === c && choisi && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); poser(choisi, i); } });
        });
        function voir() {
          couches.forEach((c, i) => { c.innerHTML = ''; c.classList.remove('mu-ko', 'mu-ok'); if (place[i]) c.append(place[i].el); else c.append(h('span', { class: 'mu-ici' }, i === 0 ? 'le plus récent' : i === nb - 1 ? 'le plus ancien' : '')); });
          O.forEach(o => { if (!place.includes(o)) reserve.append(o.el); });
          reserve.hidden = place.every(Boolean); go.disabled = !place.every(Boolean);
        }
        function valider() {
          if (fini || api.fini() || !place.every(Boolean)) return;
          const juste = place.map((o, i) => o === S[i]), ok = juste.every(Boolean), why = `${S.map(o => ecr(o.age)).join(' &lt; ')}.`;
          if (!ok && !essais++) { couches.forEach((c, i) => c.classList.toggle('mu-ko', !juste[i])); return api.essai('Les couches en rouge sont à revoir : échange les objets.'); }
          S.forEach((o, i) => { place[i] = o; }); voir(); fini = true; go.remove();
          couches.forEach((c, i) => c.classList.add(ok || juste[i] ? 'mu-ok' : 'mu-corrige'));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'mu-chantier' }, reserve, h('div', { class: 'mu-sol' }, couches)), go);
        voir();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mu-fouilles'] = mount;
  MJ.GAMES['mu-fouilles'].ages = ages;   // pour les vérifications
})(window.MJ);
