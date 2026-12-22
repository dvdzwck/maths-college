/* Mini-jeu « Les dalles du temple » (3e · probabilités, partie III : tableau à double entrée).
   Chaque case du tableau est une dalle : allume toutes celles qui réalisent l'événement, puis choisis sa probabilité.
   Pièces, roues, dés, cadenas, tirages sans remise (cases barrées). Jeu de réflexion : 8 salles, sans limite de temps, deux essais. */
(function (MJ) {
  const { h, shuffle, sound, frac } = MJ.U;
  const { epreuve, tableau, egal, fracH } = MJ.Proba;
  const FACILES = ['piece', 'roue', 'menu', 'cadenas'], SUITE = ['somme4', 'produit4', 'sans22', 'sans31', 'chifoumi', 'somme6'];

  /* Quatre probabilités de valeurs différentes, dont la bonne */
  function propositions(fav, n) {
    const vus = [fav / n], L = [{ html: fracH(fav, n), bon: true }];
    for (const [a, b] of [...shuffle([[n - fav, n], [fav, n - fav], [fav + 1, n], [fav, n + 4], [1, n]]), [1, 7], [2, 7], [5, 7]]) {
      if (L.length >= 4) break;
      if (a > 0 && b > 0 && a < b && !vus.some(v => Math.abs(v - a / b) < 1e-9)) { vus.push(a / b); L.push({ html: fracH(a, b), bon: false }); }
    }
    return L;
  }

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'hz-temple', titre: 'Les dalles du temple', bouton: '🏛️ Entrer dans le temple', unite: ['salle franchie', 'salles franchies'],
      consigne: 'Allume toutes les dalles qui réalisent l’événement, puis valide.',
      regles: ['Le sol du temple est un tableau à double entrée : chaque dalle est une issue. Allume <strong>toutes</strong> les dalles favorables.', 'La porte s’ouvre si tu donnes ensuite la bonne probabilité. Les cases barrées ✕ sont impossibles.'],
      tour(api) {
        if (!file.length) file = [...shuffle(FACILES).slice(0, 3), ...shuffle(SUITE).slice(0, 5)];
        const { E, ev, fav, n } = epreuve(file.shift());
        let essais = 0, fini = false;
        const bloc = h('div', { class: 'hz-sol', html: tableau(E, { cell: (i, j, t) => `<button type="button" class="hz-dalle" aria-pressed="false" data-i="${i}" data-j="${j}">${t}</button>` }) });
        const dalles = [...bloc.querySelectorAll('.hz-dalle')], bonne = d => !!ev.f(+d.dataset.i, +d.dataset.j), prise = d => d.classList.contains('hz-pris');
        dalles.forEach(d => d.addEventListener('click', () => { if (fini) return; d.classList.toggle('hz-pris'); d.setAttribute('aria-pressed', prise(d)); d.classList.remove('hz-ko'); sound('flip'); }));
        const bas = h('div', { class: 'hz-zone' });
        const montrer = () => dalles.forEach(d => { d.classList.toggle('hz-ok', bonne(d)); d.classList.toggle('hz-ko', prise(d) && !bonne(d)); });
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const L = dalles.filter(prise);
          if (!L.length) { api.info.textContent = 'Touche d’abord les dalles favorables.'; return; }
          const trop = L.filter(d => !bonne(d));
          if (!trop.length && L.length === fav) { fini = true; montrer(); sound('good'); question(); return; }
          if (!essais++) { trop.forEach(d => d.classList.add('hz-ko')); api.essai(trop.length ? 'Les dalles rouges ne réalisent pas l’événement.' : 'Il manque des dalles favorables.'); return; }
          fini = true; montrer(); valider.remove();
          api.faux(`Il y a ${fav} dalle${fav > 1 ? 's' : ''} favorable${fav > 1 ? 's' : ''} sur ${n} : P = ${egal(fav, n)}.`); api.continuer();
        } }, 'Valider les dalles');
        function question() {
          api.info.innerHTML = '<strong>Bonnes dalles !</strong> Quelle est la probabilité de cet événement ?';
          bas.innerHTML = '';
          const why = `${fav} dalle${fav > 1 ? 's' : ''} favorable${fav > 1 ? 's' : ''} sur ${n} : ${egal(fav, n)}.`;
          bas.append(h('p', { class: 'hz-q' }, `P(${ev.t}) = ?`), MJ.Explo.choix(propositions(fav, n), bon => { (bon ? api.bon : api.faux)(why); api.continuer(); }));
        }
        bas.append(valider);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'hz-ligne' }, h('img', { class: 'hz-perso', src: art.img.totemBrun, alt: '' }), h('div', { class: 'hz-panneau' }, h('small', {}, E.nom), h('strong', {}, `« ${ev.t} »`))),
          h('p', { class: 'hz-intro' }, E.intro), bloc, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hz-temple'] = mount;
})(window.MJ);
