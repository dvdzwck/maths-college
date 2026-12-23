/* Mini-jeu « La notice de montage » (6e · quadrilatères, partie III).
   Les étapes d'un programme de construction se sont envolées : on les touche dans l'ordre et la figure se construit sous nos yeux.
   Puis on donne la nature de la figure. Série de 6 programmes sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'kt-stage', titre: 'La notice de montage', bouton: '✂️ Lire la notice', titreFin: 'Toutes les notices sont recollées !', unite: ['notice recollée', 'notices recollées'],
      consigne: 'Touche les étapes dans l’ordre.',
      regles: ['Le vent a mélangé les étapes de la notice ! Touche-les <strong>dans l’ordre</strong> : la figure se construit au fur et à mesure.', 'Cherche les points déjà placés : une étape ne peut pas utiliser un point qui n’existe pas encore. À la fin, donne le <strong>nom le plus précis</strong> de la figure.'],
      tour(api) {
        if (!sac.length) sac = MJ.Quad.programmes();
        const E = sac.pop(), zone = h('div', { class: 'kt-zone kt-moyen' });
        let ordre; do ordre = shuffle([0, 1, 2, 3]); while (ordre.every((x, i) => x === i));
        let k = 0, rates = 0, fait = false;
        const cartes = ordre.map(i => h('button', { type: 'button', class: 'kt-carte', onclick: () => toucher(i) }, h('b', { class: 'kt-num' }, '?'), h('span', { html: E.etapes[i] })));
        const liste = h('div', { class: 'kt-cartes' }, cartes), bas = h('div', { class: 'kt-bas' });
        const maj = () => { zone.innerHTML = E.dessin(k); };
        const placer = i => { const c = cartes[ordre.indexOf(i)]; c.disabled = true; c.classList.remove('kt-non'); c.classList.add('kt-ok'); c.style.order = i - 4; c.querySelector('.kt-num').textContent = i + 1; };
        function perdre(msg) { fait = true; for (let i = 0; i < 4; i++) placer(i); k = 4; maj(); api.faux(`${msg} ${E.pourquoi}`); api.continuer(); }
        function toucher(i) {
          if (fait || api.fini() || i < k) return;
          const c = cartes[ordre.indexOf(i)];
          if (i !== k) {
            if (rates++) return perdre('Voici la notice dans l’ordre.');
            c.classList.add('kt-non');
            return api.essai('Cette étape a besoin d’un tracé ou d’un point qui n’existe pas encore.');
          }
          cartes.forEach(x => x.classList.remove('kt-non'));
          placer(i); k++; maj(); MJ.U.sound('pop');
          if (k < 4) { api.info.innerHTML = `<strong>Étape ${k} faite !</strong> Quelle est la suivante ?`; return; }
          api.info.innerHTML = '<strong>La figure est construite !</strong> Quel est son nom le plus précis ?';
          const bts = ['rectangle', 'losange', 'carre'].map(n => h('button', { type: 'button', class: 'fo-rep', onclick: e => nommer(n, e.currentTarget) }, MJ.Quad.NOM[n]));
          bas.replaceChildren(h('div', { class: 'fo-choix kt-trois-rep' }, bts));
          function nommer(n, b) {
            if (fait || api.fini()) return;
            const ok = n === E.nature;
            if (!ok) { b.disabled = true; b.classList.add('fo-mauvais'); if (!rates++) return api.essai(E.nature === 'carre' ? 'C’est vrai, mais il y a un nom plus précis.' : 'Regarde les longueurs et les angles de la notice.'); }
            fait = true; bts.forEach((x, j) => { x.disabled = true; if (['rectangle', 'losange', 'carre'][j] === E.nature) x.classList.add('fo-bon'); });
            ok ? api.bon(E.pourquoi) : api.faux(E.pourquoi);
            api.continuer();
          }
        }
        api.stage.replaceChildren(h('div', { class: 'kt-atelier kt-large' }, zone, liste), bas);
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['kt-notice'] = mount;
})(window.MJ);
