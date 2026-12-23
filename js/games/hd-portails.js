/* Mini-jeu « Les portails de l'heure » (6e · heures et durées, partie I : lire l'heure).
   Un cadran à aiguilles et un moment de la journée : il faut toucher vite le portail qui affiche le même horaire sur 24 h.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { cadran, digital, heure } = MJ.Tps;
  const MOMENTS = [['matin', '☀️ le matin', 5, 11], ['aprem', '🌤️ l’après-midi', 13, 17], ['soir', '🌙 le soir', 19, 22]];

  function epreuve() {
    const [id, texte, a, z] = pick(MOMENTS), H = rand(a, z), m = rand(0, 11) * 5, t = H * 60 + m;
    const demi = H >= 12 ? 720 : 0, inverse = demi + ((m / 5) % 12) * 60 + (H % 12) * 5;   // les deux aiguilles échangées
    const faux = [(t + 720) % 1440, inverse, m >= 30 ? t + 60 : t - 60, t + (m >= 30 ? -30 : 30)];
    return { id, texte, t, choix: shuffle([t, ...[...new Set(faux)].filter(x => x !== t).slice(0, 3)]) };
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'hd-stage', titre: 'Les portails de l’heure', bouton: '🌀 Ouvrir les portails', titreTemps: 'Les portails se referment !',
      consigne: 'Touche vite le portail qui affiche la même heure.', unite: ['portail trouvé', 'portails trouvés'], seuils: [8, 14],
      regles: ['Lis le cadran et regarde <strong>le moment de la journée</strong>, puis touche le portail qui affiche le même horaire.', 'Rappel : une journée dure 24 h. L’après-midi et le soir, on ajoute 12 h.'],
      tour(api) {
        const E = epreuve(); let fait = false;
        const why = `La petite aiguille donne les heures, la grande les minutes : il est ${heure(E.t)}.`;
        const bts = E.choix.map(x => {
          const b = h('button', { class: 'hd-portail', type: 'button' }, h('span', { class: 'hd-ecran' }, digital(x)));
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            const ok = x === E.t;
            bts[E.choix.indexOf(E.t)].classList.add('hd-ok');
            if (ok) api.bon(why); else { b.classList.add('hd-ko'); api.faux(why); }
            api.suivant(ok ? 650 : 2600);
          });
          return b;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: `hd-ciel hd-${E.id}` }, h('img', { class: 'hd-deco', src: art.img.reveil, alt: '' }), h('div', { class: 'hd-lire', html: cadran(E.t) }), h('strong', {}, E.texte)), h('div', { class: 'hd-portails' }, bts));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hd-portails'] = mount;
  MJ.GAMES['hd-portails'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
