/* Mini-jeu « L'horloge de la mairie » (3e · vitesses et débits, parties II et III : t = d ÷ v, t = V ÷ D et durées en heures et minutes).
   On calcule une durée, puis on tourne les aiguilles jusqu'à l'heure de la fin. Le piège : 0,75 h n'est pas 75 min.
   Jeu de réflexion : 8 missions, deux essais chacune. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { nb, duree, heure, horloge } = MJ.Vit;
  const DEPARTS = [545, 610, 850, 980, 1000, 870, 570, 780];
  /* Trajets [km, km/h] et réservoirs [litres, L/min] aux durées simples */
  const TRAJETS = [[45, 60], [30, 60], [60, 40], [18, 24], [12, 60], [100, 80], [15, 60], [90, 60], [90, 40], [6, 60], [72, 60], [30, 100]], CUVES = [[600, 20], [750, 50], [900, 20], [1000, 40], [1800, 20]];

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sh-stage sh-mairie', titre: 'L’horloge de la mairie', bouton: '⏰ Réparer l’horloge', unite: ['heure exacte', 'heures exactes'], titreFin: 'Turboville est à l’heure !',
      consigne: 'Tourne les aiguilles jusqu’à l’heure de la fin, puis valide.',
      regles: ['Le Professeur Bouchon a déréglé l’horloge de la mairie. Elle montre l’heure de départ : calcule la <strong>durée</strong>, puis tourne les aiguilles jusqu’à <strong>l’heure de la fin</strong>.', 'Attention au piège du professeur : 0,75 h, ce n’est pas 75 min ! Tu as deux essais.'],
      tour(api) {
        if (!file.length) file = shuffle([...shuffle(TRAJETS).slice(0, 6), ...shuffle(CUVES).slice(0, 2).map(c => [...c, 'eau'])]);
        const [a, b, eau] = file.shift(), t0 = pick(DEPARTS), dec = a / b, m = Math.round(eau ? dec : dec * 60), but = t0 + m, faux = Math.floor(dec) * 60 + Math.round(dec % 1 * 100);
        let t = t0, essais = 0, fini = false;
        const cadran = h('div', { class: 'sh-cadran' }), ecran = h('output', { class: 'sh-ecran', 'aria-live': 'polite' });
        const maj = y => { if (fini) return; t = (y + 1440) % 1440; cadran.innerHTML = horloge(t); ecran.textContent = heure(t); };
        const bt = (p, txt) => h('button', { class: `sh-pas${p < 0 ? ' sh-moins' : ''}`, type: 'button', onclick: () => { sound('flip'); maj(t + p); } }, txt);
        const why = eau ? `${nb(a)} ÷ ${b} = ${m} min${m >= 60 ? ` = ${duree(m * 60)}` : ''}. ${heure(t0)} + ${duree(m * 60)} = ${heure(but)}.` : `${a} ÷ ${b} = ${nb(dec)} h = ${duree(m * 60)}. ${heure(t0)} + ${duree(m * 60)} = ${heure(but)}.`;
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (t === t0) { api.info.textContent = 'C’est l’heure de départ : tourne les aiguilles !'; return; }
          if (t === but) { fini = true; api.bon(why); cadran.classList.add('sh-juste'); }
          else if (!essais++) { api.essai(!eau && t === t0 + faux ? `C’est le piège du professeur : ${nb(dec)} h, ce n’est pas ${duree(faux * 60)}. Multiplie la partie décimale par 60.` : t < but ? 'C’est trop tôt.' : 'C’est trop tard.'); return; }
          else { maj(but); fini = true; api.faux(why); }
          ok.remove(); api.continuer();
        } }, 'Valider l’heure');
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'sh-ligne' }, h('img', { class: 'sh-perso', src: art.img[eau ? 'aqua' : 'comete'], alt: '' }),
            h('div', { class: 'sh-panneau' }, h('small', {}, `Départ à ${heure(t0)}`), h('strong', {}, eau ? `Remplir ${nb(a)} L à ${b} L/min` : `Voler ${a} km à ${b} km/h`), h('span', {}, 'À quelle heure est-ce fini ?')),
            h('img', { class: 'sh-perso sh-mechant', src: art.img.professeur, alt: '' })),
          h('div', { class: 'sh-atelier' }, cadran, h('div', { class: 'sh-tableau' }, ecran, h('div', { class: 'sh-pas-zone' }, bt(60, '+ 1 h'), bt(10, '+ 10 min'), bt(5, '+ 5 min'), bt(1, '+ 1 min'), bt(-60, '− 1 h'), bt(-10, '− 10 min'), bt(-5, '− 5 min'), bt(-1, '− 1 min')))), ok);
        maj(t0);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sh-horloge'] = mount;
})(window.MJ);
