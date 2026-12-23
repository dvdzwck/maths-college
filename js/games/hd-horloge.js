/* Mini-jeu « La grande horloge » (6e · heures et durées, partie I : lire l'heure, fractions d'heure).
   On fait tourner les aiguilles (au doigt, à la souris ou avec les boutons) jusqu'à l'heure demandée ; la petite aiguille suit la grande.
   Jeu de réflexion : 8 horaires, deux essais chacun. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { cadran, heure, digital } = MJ.Tps;
  const NOM = ['', 'une heure', 'deux heures', 'trois heures', 'quatre heures', 'cinq heures', 'six heures', 'sept heures', 'huit heures', 'neuf heures', 'dix heures', 'onze heures'];
  const MOTS = [['et quart', 15], ['et demie', 30], ['moins le quart', -15], ['moins dix', -10], ['moins vingt', -20], ['vingt', 20], ['dix', 10]];

  /* Une demande : { titre, but (minutes), depart?, aide } */
  const GENS = {
    ecran() { const t = rand(13, 23) * 60 + rand(1, 11) * 5; return { titre: `<span class="hd-ecran">${digital(t)}</span>`, but: t, aide: `Sur un cadran, on enlève 12 h : ${heure(t)}, c’est ${heure(t - 720)} de l’après-midi ou du soir.` }; },
    mots() { const H = rand(2, 11), [w, m] = pick(MOTS); return { titre: `${NOM[H]} ${w}`, but: H * 60 + m, aide: m < 0 ? `« Moins » : il reste ${-m} minutes avant ${heure(H * 60)}.` : `${heure(H * 60)}, puis ${m} minutes.` }; },
    avance() { const a = rand(2, 10) * 60 + pick([10, 15, 20, 30, 40, 45, 50]), [w, d] = pick([['d’un quart d’heure', 15], ['d’une demi-heure', 30], ['de trois quarts d’heure', 45], ['de 20 minutes', 20]]); return { titre: `Avance ${w}`, but: a + d, depart: a, aide: `Il était ${heure(a)} : avance ${w}, c’est ${d} minutes.` }; }
  };
  const serie = () => shuffle(['ecran', 'ecran', 'ecran', 'mots', 'mots', 'mots', 'avance', 'avance']);

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'hd-stage', titre: 'La grande horloge', bouton: '⏰ Remonter l’horloge', unite: ['horaire exact', 'horaires exacts'], titreFin: 'La machine est à l’heure !',
      consigne: 'Tourne les aiguilles jusqu’à l’heure demandée, puis valide.',
      regles: ['Pour partir, la machine doit être réglée sur la bonne heure. <strong>Fais tourner la grande aiguille</strong> : la petite la suit, comme sur une vraie horloge. Touche le centre du cadran pour régler directement l’heure.', 'Tu as deux essais par horaire.'],
      tour(api) {
        if (!file.length) file = serie();
        const E = GENS[file.shift()](), mod = x => ((x % 720) + 720) % 720;
        let t = E.depart != null ? E.depart : 720, rates = 0, fini = false, main = null;
        const zone = h('div', { class: 'hd-regler', role: 'group', 'aria-label': 'Cadran à régler' });
        const maj = y => { t = mod(y); zone.innerHTML = cadran(t, { label: `Cadran réglé, grande aiguille sur ${t % 60 / 5 || 12}` }); };
        const angle = e => { const r = zone.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; return { a: (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360, r: Math.hypot(x, y) / r.width * 200 }; };
        const tourner = e => {
          const { a } = angle(e), m = t % 60; let y;
          if (main === 'petite') y = Math.round((a - m / 2) / 30) * 60 + m;
          else { let d = Math.round(a / 30) * 5 % 60 - m; if (d > 30) d -= 60; if (d <= -30) d += 60; y = t + d; }
          if (mod(y) !== t) { sound('flip'); maj(y); }
        };
        zone.addEventListener('pointerdown', e => { if (fini) return; e.preventDefault(); main = angle(e).r < 52 ? 'petite' : 'grande'; zone.setPointerCapture(e.pointerId); tourner(e); });
        zone.addEventListener('pointermove', e => { if (main && !fini) tourner(e); });
        ['pointerup', 'pointercancel'].forEach(n => zone.addEventListener(n, () => { main = null; }));
        const bt = (p, txt) => h('button', { class: 'hd-pas', type: 'button', onclick: () => { if (fini) return; sound('flip'); maj(t + p); } }, txt);
        const why = `${E.aide} La grande aiguille est sur le ${mod(E.but) % 60 / 5 || 12}.`;
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const but = mod(E.but);
          if (t === but) { api.bon(why); zone.classList.add('hd-juste'); }
          else if (!rates++) {
            const inverse = (but % 60 / 5 % 12) * 60 + Math.floor(but / 60) * 5;
            return api.essai(t === inverse ? 'Tu as échangé les deux aiguilles : la grande montre les minutes.' : t % 60 === but % 60 ? `Les minutes sont bonnes, pas l’heure. ${E.aide}` : E.aide);
          } else { maj(but); api.faux(why); }
          fini = true; ok.remove(); pas.remove(); api.continuer();
        } }, 'Valider l’heure');
        const pas = h('div', { class: 'hd-pas-zone' }, bt(-60, '− 1 h'), bt(60, '+ 1 h'), bt(-5, '− 5 min'), bt(5, '+ 5 min'));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, E.depart != null ? `Il est ${heure(E.depart)}` : 'Règle la machine sur'), h('strong', { html: E.titre })),
          h('div', { class: 'hd-atelier' }, h('img', { class: 'hd-perso', src: art.img.professeur, alt: '' }), zone, h('div', { class: 'hd-cote' }, pas, ok)));
        maj(t);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hd-horloge'] = mount;
})(window.MJ);
