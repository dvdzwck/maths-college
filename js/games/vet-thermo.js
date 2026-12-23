/* Mini-jeu « Le thermomètre » (5e · nombres décimaux, partie III : droite graduée).
   Un thermomètre est une droite graduée verticale. Une fois sur deux, on lit la température ; sinon, on règle le mercure.
   La graduation change : 0,1 ; 0,2 ; 0,25 ; 0,5 ; 0,01. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { ecr, num } = MJ.Dec;
  const { thermo, lireThermo } = MJ.Vet;

  /* debut et pas en millièmes ; un nombre écrit toutes les `tous` graduations, écart en millièmes */
  const GRAD = [[100, 20, 10], [200, 10, 5], [250, 8, 4], [500, 6, 2], [10, 20, 10], [20, 10, 5]];
  function epreuve([pas, n, tous], lire) {
    const debut = pas < 50 ? rand(370, 394) * 100 : rand(36, 38) * 1000;
    let i; do { i = rand(1, n - 1); } while (i % tous === 0);
    return { debut, pas, n, tous, i, lire, m: debut + i * pas, ecart: pas * tous };
  }
  const QUI = [['chat', 'Moka'], ['lapin', 'Plume'], ['chiot', 'Biscuit'], ['cobaye', 'Noisette'], ['hamster', 'Pistache']];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], k = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vet-stage', titre: 'Le thermomètre', bouton: '🌡️ Prendre la température', unite: ['température juste', 'températures justes'], titreFin: 'Plus de fièvre à la clinique !',
      regles: ['Un thermomètre est une <strong>droite graduée</strong> : lis la température d’un patient, ou règle le mercure à la hauteur demandée.',
        'Commence toujours par chercher la <strong>valeur d’une graduation</strong> : elle change d’un thermomètre à l’autre ! Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GRAD);
        const E = epreuve(sac.pop(), k++ % 2 === 0), [img, nom] = pick(QUI), rep = num(E.m);
        const aide = `De ${ecr(E.debut)} à ${ecr(E.debut + E.ecart)}, il y a ${E.tous} intervalles`, why = `${aide} : ${ecr(E.ecart)} ÷ ${E.tous} = ${ecr(E.pas)}. ${nom} a <strong>${ecr(E.m)} °C</strong>.`;
        let essais = 0, fini = false, i = E.lire ? E.i : 0;
        api.info.textContent = E.lire ? 'Lis la température et tape-la.' : 'Touche le thermomètre à la bonne hauteur, ou utilise les flèches.';
        const zone = h('div', { class: `vet-tube${E.lire ? '' : ' vet-reglable'}` });
        const dessine = () => { zone.innerHTML = thermo({ ...E, i }); };
        const regler = j => { if (fini || E.lire || j < 0 || j > E.n) return; i = j; dessine(); };
        if (!E.lire) {
          let tient = false;
          const va = e => regler(lireThermo(zone.firstElementChild, E, e));
          zone.addEventListener('pointerdown', e => { e.preventDefault(); tient = true; zone.setPointerCapture(e.pointerId); va(e); sound('pop'); });
          zone.addEventListener('pointermove', e => { if (tient) va(e); });
          ['pointerup', 'pointercancel'].forEach(t => zone.addEventListener(t, () => { tient = false; }));
        }
        const champ = h('input', { class: 'q-trou', size: 6, inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Température en degrés' });
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        function valider() {
          if (fini || api.fini()) return;
          let ok, bad;
          if (E.lire) {
            const r = rep.check(champ.value);
            if (/^\s*$/.test(champ.value) || /nombre/.test(r.msg || '')) { api.info.textContent = 'Tape un nombre, par exemple 37,5.'; return; }
            ok = r.ok; bad = `${aide}. Que vaut une graduation ?`;
          } else { ok = i === E.i; bad = `Le mercure indique ${ecr(E.debut + i * E.pas)} °C. ${aide}.`; }
          if (!ok && !essais++) { champ.select(); return api.essai(bad); }
          fini = true; go.remove(); i = E.i; dessine(); champ.readOnly = true; champ.value = ecr(E.m); champ.classList.add(ok ? 'ok' : 'corrige');
          if (ok) api.bon(why); else api.faux(why);
          reglage.append(h('p', { class: `vet-q ${ok ? 'vet-juste' : 'vet-rate'}` }, `${ecr(E.m)} °C`));
          api.continuer();
        }
        const pas = (t, d, l) => h('button', { class: 'vet-pas', type: 'button', 'aria-label': l, onclick: () => { regler(i + d); sound('pop'); } }, t);
        const reglage = h('div', { class: 'vet-reglage' }, h('img', { class: 'vet-perso', src: art.img[img], alt: '' }),
          h('div', { class: 'fo-panneau-q' }, h('small', {}, E.lire ? `Quelle est la température de ${nom} ?` : `Règle le thermomètre de ${nom} :`), h('strong', {}, E.lire ? '? °C' : `${ecr(E.m)} °C`)),
          E.lire ? h('label', { class: 'vet-q' }, champ, ' °C') : h('div', { class: 'vet-pm' }, pas('↓', -1, 'Baisser d’une graduation'), pas('↑', 1, 'Monter d’une graduation')), go);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vet-duo' }, zone, reglage));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vet-thermo'] = mount;
  MJ.GAMES['vet-thermo'].epreuve = epreuve;   // pour les vérifications
  MJ.GAMES['vet-thermo'].GRAD = GRAD;
})(window.MJ);
