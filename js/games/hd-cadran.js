/* Mini-jeu « Le réservoir à minutes » (6e · heures et durées, partie II : durées écrites avec une virgule).
   Un disque plein vaut 1 h. Aller : remplir le disque pour 0,75 h. Retour : lire le disque et choisir l'écriture à virgule.
   Jeu de réflexion : 8 questions, deux essais chacune. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { nb } = MJ.Vit;
  const { reservoir, duree, S } = MJ.Tps;
  const VAL = [[.5, 30], [.25, 15], [.75, 45], [.1, 6], [.2, 12]];   // valeurs de la leçon
  const EXPLI = { 30: '0,5 h, c’est la moitié d’une heure', 15: '0,25 h, c’est un quart d’heure', 45: '0,75 h, c’est trois quarts d’heure', 6: '0,1 h, c’est 60 ÷ 10', 12: '0,2 h, c’est deux fois 0,1 h' };

  function serie() {
    const L = [...shuffle(VAL), ...shuffle(VAL.slice(0, 3))];
    let k = 0;
    return L.map(([d, m], i) => ({ d, m, e: i < 2 ? 0 : rand(0, 2), retour: d >= .25 && k++ % 2 === 1 }));
  }

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'hd-stage', titre: 'Le réservoir à minutes', bouton: '⛽ Faire le plein', unite: ['plein exact', 'pleins exacts'], titreFin: 'Le réservoir est prêt !',
      regles: ['Un disque plein, c’est <strong>1 heure</strong>, donc 60 minutes. La machine affiche une durée avec une virgule : <strong>remplis le disque</strong> avec le bon nombre de minutes.', 'Attention au piège : 0,25 h, ce n’est pas 25 min ! Tu as deux essais.'],
      tour(api) {
        if (!file.length) file = serie();
        const E = file.shift(), ecrit = `${nb(E.e + E.d)}${S}h`, why = `${EXPLI[E.m]} : ${E.m}${S}min. Donc ${ecrit} = ${duree(E.e * 60 + E.m)}.`;
        const pleins = Array.from({ length: E.e }, () => h('div', { class: 'hd-plein', html: reservoir(60) }));
        const disque = h('div', { class: 'hd-disque' });
        api.stage.innerHTML = '';
        const tete = h('div', { class: 'hd-tete' }, h('img', { class: 'hd-perso hd-petit', src: art.img[E.retour ? 'professeur' : 'machine'], alt: '' }),
          h('div', { class: 'fo-panneau-q' }, h('small', {}, E.retour ? 'Quelle durée la machine affiche-t-elle ?' : 'Remplis pour voyager'), h('strong', {}, E.retour ? `${duree(E.e * 60 + E.m)} = ?` : ecrit)));
        const ligne = h('div', { class: 'hd-disques' }, pleins, disque);
        api.stage.append(tete, ligne);

        if (E.retour) {
          api.info.textContent = 'Choisis la bonne écriture à virgule.';
          disque.innerHTML = reservoir(E.m);
          const piege = `${E.e},${E.m}`, autres = VAL.slice(0, 3).filter(v => v[1] !== E.m).map(v => nb(E.e + v[0]));
          const R = shuffle([{ html: ecrit, bon: true }, { html: `${piege}${S}h`, indice: `${E.m}${S}min, ce n’est pas 0,${E.m}${S}h : regarde quelle part du disque est remplie.` }, ...autres.map(x => ({ html: `${x}${S}h`, indice: 'Regarde quelle part du disque est remplie : un quart, la moitié, trois quarts ?' }))]);
          api.stage.append(MJ.Explo.essais(api, R, { classe: 'hd-choix', pourquoi: why }).el);
          return;
        }

        api.info.textContent = `Tourne la poignée rouge${E.e ? ' du dernier disque' : ''}, puis valide.`;
        let m = 0, rates = 0, fini = false, tire = false;
        const lu = h('output', { class: 'hd-ecran', 'aria-live': 'polite' });
        const maj = y => { m = Math.max(0, Math.min(60, y)); disque.innerHTML = reservoir(m, { poignee: !fini }); lu.textContent = `${m} min`; };
        const viser = (e, debut) => {
          const r = disque.getBoundingClientRect(), a = (Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180 / Math.PI + 360) % 360;
          let y = Math.round(a / 18) * 3;
          if (!debut) { if (m >= 45 && y <= 15) y = 60; else if (m <= 15 && y >= 45) y = 0; }   // la poignée s'arrête à 0 et à 60
          if (y !== m) { sound('flip'); maj(y); }
        };
        disque.classList.add('hd-actif');
        disque.addEventListener('pointerdown', e => { if (fini) return; e.preventDefault(); tire = true; disque.setPointerCapture(e.pointerId); viser(e, true); });
        disque.addEventListener('pointermove', e => { if (tire && !fini) viser(e); });
        ['pointerup', 'pointercancel'].forEach(n => disque.addEventListener(n, () => { tire = false; }));
        const bt = (p, t) => h('button', { class: 'hd-pas', type: 'button', onclick: () => { if (!fini) { sound('flip'); maj(m + p); } } }, t);
        const pas = h('div', { class: 'hd-pas-zone' }, bt(-3, '− 3 min'), lu, bt(3, '+ 3 min'));
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (!m) { api.info.textContent = 'Remplis d’abord le disque.'; return; }
          const juste = m === E.m;
          if (!juste && !rates++) return api.essai(Math.abs(m - E.d * 100) < 3 ? `${nb(E.d)}${S}h, ce n’est pas ${Math.round(E.d * 100)}${S}min. Une heure vaut 60 minutes, pas 100.` : `Cherche ${nb(E.d)} × 60.${E.d < .25 ? ' Pour 0,1 h, on divise 60 par 10.' : ' Quelle part d’heure est-ce ?'}`);
          fini = true; maj(E.m); disque.classList.remove('hd-actif');
          juste ? api.bon(why) : api.faux(why);
          ok.remove(); pas.querySelectorAll('button').forEach(b => b.remove()); api.continuer();
        } }, 'Valider');
        api.stage.append(pas, ok);
        maj(0);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hd-cadran'] = mount;
  MJ.GAMES['hd-cadran'].serie = serie;   // pour les vérifications
})(window.MJ);
