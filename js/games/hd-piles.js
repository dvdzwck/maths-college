/* Mini-jeu « Les piles de 60 minutes » (6e · heures et durées, partie II : convertir).
   Aller : 137 min, combien de piles de 60 min (donc d'heures) et combien de minutes restent ? C'est la division euclidienne par 60.
   Retour : 2 piles et 17 min, combien de minutes en tout ? Parfois avec des minutes et des secondes.
   Jeu de réflexion : 8 questions, deux essais chacune. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { duree, MS, S } = MJ.Tps;
  const RESTES = [5, 10, 15, 17, 20, 25, 30, 35, 40, 45];
  const tirer = (retour, sec) => ({ retour, sec, q: rand(1, retour ? 3 : 4), r: pick(RESTES) });
  const serie = () => [...shuffle([[false, false], [false, false], [true, false]]), ...shuffle([[false, false], [false, true], [false, true], [true, false], [true, true]])].map(x => tirer(...x));

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'hd-stage', titre: 'Les piles de 60 minutes', bouton: '🔋 Charger la machine', unite: ['charge exacte', 'charges exactes'], titreFin: 'La machine est chargée !',
      regles: ['La machine marche avec des piles de <strong>60 minutes</strong> : une pile, c’est <strong>1 heure</strong>. Mets le plus de piles possible, puis écris les minutes qui restent.', 'Parfois, c’est l’inverse : compte toutes les minutes. Et avec des secondes, une pile de 60 s, c’est 1 minute !'],
      tour(api) {
        if (!file.length) file = serie();
        const E = file.shift(), N = E.q * 60 + E.r, unites = E.sec ? MS : ['h', 'min'], [U, u] = unites;
        let n = E.retour ? E.q : 0, rates = 0, fini = false;
        api.info.textContent = E.retour ? `Compte toutes les ${E.sec ? 'secondes' : 'minutes'}.` : 'Ajoute des piles, puis écris le reste.';
        const rangee = h('div', { class: 'hd-piles' }), calcul = h('p', { class: 'hd-calcul', 'aria-live': 'polite' });
        const dessine = () => {
          rangee.innerHTML = '';
          for (let i = 0; i < n; i++) rangee.append(h('span', { class: 'hd-pile' }, h('b', {}, '60'), h('small', {}, u)));
          if (E.retour) rangee.append(h('span', { class: 'hd-plus' }, '+'), h('span', { class: 'hd-pile hd-reste' }, h('b', {}, String(E.r)), h('small', {}, u)));
          else if (!n) rangee.append(h('span', { class: 'hd-vide' }, 'Aucune pile'));
          calcul.textContent = E.retour ? '' : `60 × ${n} = ${60 * n}`;
        };
        const plus = d => { if (fini || n + d < 0 || n + d > 6) return; n += d; sound('pop'); dessine(); };
        const champ = h('input', { class: 'q-trou', size: 5, inputmode: 'numeric', autocomplete: 'off', 'aria-label': E.retour ? 'Total' : 'Reste' });
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
        const why = E.retour ? `60 × ${E.q} + ${E.r} = ${N} : ${duree(N, unites)} = ${N}${S}${u}.` : `${N} = 60 × ${E.q} + ${E.r}, donc ${N}${S}${u} = ${duree(N, unites)}.`;
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider');
        function valider() {
          if (fini || api.fini()) return;
          const v = champ.value.trim().replace(/\s*(min|s|h)$/i, '').replace(/\s/g, '');
          if (!/^\d+$/.test(v)) { api.info.textContent = E.retour ? 'Écris le nombre total.' : 'Écris aussi ce qui reste (0 s’il ne reste rien).'; champ.focus({ preventScroll: true }); return; }
          const x = Number(v), juste = E.retour ? x === N : n === E.q && x === E.r;
          if (juste) api.bon(why);
          else if (!rates++) {
            api.essai(E.retour ? (x === E.q * 100 + E.r ? 'Une pile vaut 60, pas 100.' : `Calcule d’abord 60 × ${E.q}.`)
              : 60 * n > N ? `60 × ${n} = ${60 * n} : c’est plus que ${N}. Enlève une pile.`
                : n < E.q ? `Il reste ${N - 60 * n}${S}${u} : tu peux encore mettre une pile.`
                  : `Les piles sont bonnes. Que reste-t-il quand on enlève ${60 * n} à ${N} ?`);
            return;
          } else { n = E.q; dessine(); champ.value = E.retour ? N : E.r; api.faux(why); }
          fini = true; champ.readOnly = true; champ.classList.add(juste ? 'ok' : 'corrige'); ok.remove(); api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'hd-tete' }, h('img', { class: 'hd-perso hd-petit', src: art.img.tortue, alt: '' }), h('div', { class: 'fo-panneau-q' }, h('small', {}, E.retour ? `Combien de ${E.sec ? 'secondes' : 'minutes'} ?` : `Une pile = 60${S}${u} = 1${S}${U}`), h('strong', {}, E.retour ? `${duree(N, unites)} = ?` : `${N}${S}${u}`))),
          h('div', { class: 'hd-machine' }, rangee, E.retour ? null : h('div', { class: 'hd-pas-zone' }, h('button', { class: 'hd-pas', type: 'button', onclick: () => plus(-1) }, '− 1 pile'), h('button', { class: 'hd-pas', type: 'button', onclick: () => plus(1) }, '+ 1 pile')), calcul),
          h('div', { class: 'hd-reponse' }, E.retour ? 'En tout :' : h('span', {}, 'Il reste :'), champ, u), ok);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hd-piles'] = mount;
})(window.MJ);
