/* Mini-jeu « Les lapins gourmands » (6e · chapitre 15, partie II) : partager a carottes entre b lapins, c'est donner a/b de carotte à chacun.
   L'élève choisit en combien de morceaux égaux couper chaque carotte (le dénominateur) et combien de morceaux donner à chaque lapin
   (le numérateur), puis distribue : chaque morceau prend la couleur de son lapin. Toute part égale à a/b convient (3/4 ou 6/8).
   Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, frac, dec } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, avant = '';
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pg-stage', serie: 8, titre: 'Les lapins gourmands', bouton: '🥕 À table !', titreFin: 'Tous les lapins sont rassasiés !', unite: ['partage réussi', 'partages réussis'],
      regles: ['Partage les carottes entre les lapins : chacun doit recevoir <strong>la même part</strong>, et il ne doit <strong>rien rester</strong>.',
        'Coupe toutes les carottes en morceaux égaux, puis choisis combien de morceaux tu donnes à chaque lapin.'],
      tour(api) {
        const L = MJ.Pota.PARTAGES[Math.min(3, Math.floor(num++ % 8 / 2))];
        let a, b; do { [a, b] = pick(L); } while (`${a}/${b}` === avant);
        avant = `${a}/${b}`;
        let essais = 0, fait = false;
        const carottes = h('div', { class: 'pg-carottes', html: art.carottes(a, 1) }), part = h('div', { class: 'pg-part' });
        const change = () => { if (fait) return; carottes.innerHTML = art.carottes(a, coupe.val()); part.innerHTML = `Chaque lapin reçoit ${frac(donne.val(), coupe.val())} de carotte`; };
        const coupe = MJ.Mult.compteur({ min: 1, max: 10, nom: 'morceaux par carotte', change: () => change() });
        const donne = MJ.Mult.compteur({ min: 1, max: 12, nom: 'morceaux par lapin', change: () => change() });
        const valider = h('button', { class: 'btn', onclick: distribuer }, 'Distribuer');
        const lapins = h('div', { class: 'pg-lapins' }, Array.from({ length: b }, (_, i) => h('div', { class: 'pg-lapin' }, h('img', { src: art.img.lapin, alt: '' }), h('b', { style: `background:${art.COUL[i]};color:${i === 4 ? '#33261a' : '#fff'}` }, String(i + 1)))));
        /* À qui va chaque morceau : on sert les lapins l'un après l'autre ; -1 : morceau qui reste */
        const servir = (d, n) => Array.from({ length: a * d }, (_, i) => (Math.floor(i / n) < b ? Math.floor(i / n) : -1));
        function distribuer() {
          if (fait || api.fini()) return;
          const d = coupe.val(), n = donne.val(), total = a * d, juste = n * b === total;
          const why = `${a} carotte${a > 1 ? 's' : ''} pour ${b} lapins : ${a} ÷ ${b} = ${frac(a, b)}${MJ.Pota.decimale(a, b) ? ` = ${dec(a / b)}` : ''}. Et ${b} × ${frac(a, b)} = ${a}.`;
          carottes.innerHTML = art.carottes(a, d, servir(d, n));
          const fin = () => { fait = true; coupe.figer(); donne.figer(); valider.remove(); api.continuer(); };
          if (juste) {
            lapins.classList.add('pg-content');
            api.bon(d === b ? why : `${frac(n, d)} = ${frac(a, b)}. ${why}`);
            return fin();
          }
          const msg = total % b ? `${a} × ${d} = ${total} morceau${total > 1 ? 'x' : ''} : impossible d’en donner autant à chacun des ${b} lapins. Coupe autrement !`
            : n * b > total ? `Il n’y a que ${total} morceaux : pas assez pour en donner ${n} à chacun des ${b} lapins.` : `Il reste ${total - n * b} morceau${total - n * b > 1 ? 'x' : ''} : chaque lapin peut en avoir plus.`;
          if (!essais++) return api.essai(msg);
          api.faux(`${msg} ${why}`);
          coupe.mettre(b); donne.mettre(a); fait = true;
          carottes.innerHTML = art.carottes(a, b, servir(b, a)); part.innerHTML = `Chaque lapin reçoit ${frac(a, b)} de carotte`;
          fin();
        }
        api.stage._sol = () => { coupe.mettre(b); donne.mettre(a); valider.click(); };   // pour les vérifications automatiques
        api.stage.replaceChildren(
          h('div', { class: 'pg-ordre', html: `<strong>${a} carotte${a > 1 ? 's' : ''}</strong> pour <strong>${b} lapins</strong>` }),
          lapins, carottes,
          h('div', { class: 'pg-reglages' },
            h('div', { class: 'pg-reglage' }, h('span', {}, 'Morceaux dans chaque carotte'), coupe.el),
            h('div', { class: 'pg-reglage' }, h('span', {}, 'Morceaux pour chaque lapin'), donne.el)),
          part, valider);
        change();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pg-lapins'] = mount;
})(window.MJ);
