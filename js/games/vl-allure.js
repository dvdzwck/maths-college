/* Mini-jeu « Pile à l'heure » (4e · vitesses, partie I : v = d ÷ t, d = v × t, t = d ÷ v).
   Une grandeur manque : l'allure, le kilomètre du ravitaillement ou la durée de l'étape. L'élève la règle avec le curseur,
   puis lance le cycliste : on le voit arriver trop tôt, trop tard ou pile à l'heure. Jeu de réflexion : 8 étapes, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { duree, nb } = MJ.Vit;
  const { TRAJETS, h10 } = MJ.Velo;
  /* Réglage : [minimum, maximum, pas, valeur de départ] */
  const CURSEUR = { v: [5, 50, 5, 25], d: [5, 90, 1, 45], t: [6, 180, 3, 60] };
  const ORDRE = ['v', 'd', 't', 'v', 't', 'd', 'v', 't'];
  const ecrit = { v: x => `${x} km/h`, d: x => `${x} km`, t: x => duree(x * 60) };

  function partie(n) {
    const k = ORDRE[n % 8], L = n < 3 ? TRAJETS.filter(x => x[1] % 30 === 0) : TRAJETS.filter(x => x[1] !== 60), [d, t, v] = pick(L), sol = { d, t, v }[k];
    return sol === CURSEUR[k][3] ? partie(n) : { k, d, t, v, sol };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vl-stage', titre: 'Pile à l’heure', bouton: '⏱️ Prendre le départ', unite: ['étape réussie', 'étapes réussies'], titreFin: 'Quelle régularité !',
      consigne: 'Règle la grandeur qui manque, puis lance le cycliste.',
      regles: ['Il manque la <strong>vitesse</strong>, la <strong>distance</strong> ou la <strong>durée</strong>. Calcule-la, règle-la avec le curseur, puis appuie sur « Partir ! ».', 'Pense à convertir les minutes en <strong>heures</strong> : 45 min = 0,75 h.'],
      tour(api) {
        const P = partie(n++), [min, max, pas, dep] = CURSEUR[P.k];
        let rates = 0, occupe = false, fini = false;
        const texte = {
          v: `L’étape fait <b>${P.d} km</b> et il faut arriver au bout de <b>${duree(P.t * 60)}</b>. À quelle allure rouler ?`,
          d: `Le cycliste roule à <b>${P.v} km/h</b>. Où sera-t-il au bout de <b>${duree(P.t * 60)}</b> ? Place le ravitaillement au bon endroit.`,
          t: `L’étape fait <b>${P.d} km</b> et le cycliste roule à <b>${P.v} km/h</b>. Au bout de combien de temps arrive-t-il ?`
        }[P.k];
        const nom = { v: 'Vitesse', d: 'Distance', t: 'Durée' }[P.k];
        const val = h('output', { class: 'vl-valeur' }, ecrit[P.k](dep));
        const cur = h('input', { type: 'range', class: 'vl-curseur', min, max, step: pas, value: dep, 'aria-label': nom, oninput: () => maj() });
        const bouger = s => { if (occupe || fini) return; cur.value = Number(cur.value) + s * pas; maj(); };
        const maj = () => { val.textContent = ecrit[P.k](Number(cur.value)); cur.setAttribute('aria-valuetext', val.textContent); if (P.k === 'd') poser(Number(cur.value)); };
        const coureur = h('img', { class: 'vl-coureur-route', src: art.img[pick(['cycliste', 'cycliste2', 'cycliste3', 'cycliste4'])], alt: 'Le cycliste' });
        const fanion = h('div', { class: 'vl-fanion' }, h('i', {}), h('span', {})), bornes = h('div', { class: 'vl-piste' }, h('div', { class: 'vl-pre' }), h('div', { class: 'vl-bitume' }), fanion, coureur);
        const panneau = h('p', { class: 'vl-chrono', 'aria-live': 'polite' }, '⏱\u00a00 min');
        /* L'échelle de la route : 92 % de la largeur pour maxi kilomètres */
        const maxi = P.k === 'd' ? 90 : P.d * 1.3, pc = km => 4 + 84 * Math.min(1, km / maxi);
        const poser = km => { fanion.style.left = `${pc(km)}%`; fanion.lastChild.textContent = `${km} km`; };
        poser(P.k === 'd' ? dep : P.d);
        const rouler = (km, min_, fin) => {
          occupe = true; go.disabled = cur.disabled = true;
          coureur.style.transition = 'none'; coureur.style.left = `${pc(0)}%`; void coureur.offsetWidth;
          coureur.style.transition = 'left 1.3s linear'; coureur.style.left = `${pc(km)}%`; coureur.classList.add('vl-roule'); sound('flip');
          panneau.textContent = `⏱\u00a0${duree(Math.round(min_ * 60))}`;
          api.plus(1400, () => { coureur.classList.remove('vl-roule'); occupe = false; go.disabled = cur.disabled = false; fin(); });
        };
        const formule = { v: `v = d ÷ t = ${P.d} ÷ ${h10(P.t)} = ${P.v} km/h.`, d: `d = v × t = ${P.v} × ${h10(P.t)} = ${P.d} km.`, t: `t = d ÷ v = ${P.d} ÷ ${P.v} = ${h10(P.t)} h${P.t % 60 ? ` = ${duree(P.t * 60)}` : ''}.` }[P.k];
        const partir = () => {
          if (occupe || fini || api.fini()) return;
          const x = Number(cur.value), juste = x === P.sol;
          /* où est-il quand le chrono s'arrête ? */
          const temps = P.k === 't' ? x : P.t, km = P.k === 'v' ? x * P.t / 60 : P.k === 't' ? P.v * x / 60 : P.d;
          rouler(km, temps, () => {
            if (juste) { clore(); api.bon(formule); return api.continuer(); }
            const trop = P.k === 'd' ? P.d > x : km > P.d;
            const constat = P.k === 'd' ? `Au bout de ${duree(P.t * 60)}, il ${trop ? 'a dépassé le ravitaillement' : 'n’est pas encore au ravitaillement'}.` : `Au bout de ${duree(temps * 60)}, il ${trop ? 'a déjà dépassé l’arrivée' : 'n’est pas encore arrivé'}.`;
            if (!rates++) return api.essai(`${constat}${P.t % 60 && P.k !== 't' ? ` ${duree(P.t * 60)} = ${h10(P.t)} h.` : ''}`);
            cur.value = P.sol; maj(); clore(); rouler(P.d, P.t, () => { go.disabled = cur.disabled = true; }); go.disabled = cur.disabled = true;
            api.faux(formule); api.continuer();
          });
        };
        const clore = () => { fini = true; go.disabled = cur.disabled = true; val.classList.add('vl-juste'); };
        const go = h('button', { type: 'button', class: 'btn', onclick: partir }, 'Partir !');
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'vl-enonce', html: texte }), h('div', { class: 'vl-duo-route' }, panneau, bornes),
          h('div', { class: 'vl-reglage' }, h('span', {}, `${nom} :`), val, h('button', { type: 'button', class: 'fo-rep vl-pas', 'aria-label': 'Moins', onclick: () => bouger(-1) }, '−'), cur, h('button', { type: 'button', class: 'fo-rep vl-pas', 'aria-label': 'Plus', onclick: () => bouger(1) }, '+'), go), MJ.Velo.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vl-allure'] = mount;
  Object.assign(mount, { partie, CURSEUR });
})(window.MJ);
