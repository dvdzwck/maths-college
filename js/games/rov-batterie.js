/* Mini-jeu « La batterie de Sillon » (4e · Algorithmique, partie III : les variables).
   Un petit script change la variable « énergie » : mettre, ajouter, multiplier, répéter. L'élève prévoit la valeur finale
   en remplissant la batterie (20 cases), puis lance le programme et voit la valeur changer bloc après bloc.
   Série de 8 programmes, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, sound } = MJ.U;
  const MAX = 20, E = 'énergie';

  /* Chaque programme donne une valeur finale entière de 0 à 20 */
  function programme(n) {
    const { met, aj, rp } = MJ.Dnb, v = MJ.Cond.v;
    const P = [
      () => { const a = rand(3, 10), b = rand(2, 8); return [met(E, a), aj(E, b)]; },
      () => { const a = rand(8, 15), b = rand(2, 6), c = rand(1, 5); return [met(E, a), aj(E, -b), aj(E, c)]; },
      () => { const a = rand(6, 14), b = rand(2, 5), c = rand(2, 9); return [met(E, a), aj(E, b), met(E, c)]; },         // « mettre » remplace
      () => { const a = rand(2, 7), c = rand(1, 5); return [met(E, a), met(E, { fois: [v(E), 2] }), aj(E, c)]; },
      () => { const a = rand(0, 5), k = rand(3, 5), p = pick([2, 3]); return [met(E, a), rp(k, aj(E, p))]; },
      () => { const k = rand(2, 4), p = pick([2, 3]); return [met(E, 20), rp(k, aj(E, -p)), aj(E, 1)]; },
      () => { const a = pick([1, 2]), k = a === 1 ? pick([3, 4]) : 3; return [met(E, a), rp(k, met(E, { fois: [v(E), 2] }))]; },
      () => { const a = rand(1, 3), k = pick([2, 3]); return [met('soleil', a), met(E, 2), rp(k, aj(E, v('soleil'))), aj(E, rand(1, 4))]; }
    ];
    return P[n]();
  }
  /* Les valeurs prises par la variable, dans l'ordre d'exécution : [{ i: bloc, val }] */
  function suivre(blocs) {
    const pas = []; let vars = {}, k = 0;
    const run = (liste, rang) => liste.forEach((b, j) => {
      if (b.op === 'repeter') { const debut = k; for (let r = 0; r < b.n; r++) { k = debut; run(b.corps, rang); } k = debut + b.corps.length; return; }
      vars = MJ.Scr.executer([b], { vars }).vars;
      if (b.v === E) pas.push({ i: k, val: vars[E] });
      k++;
    });
    run(blocs);
    return pas;
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'rj-stage rov-stage', titre: 'La batterie de Sillon', bouton: '🔋 Brancher la batterie', titreFin: 'Batterie rechargée !', unite: ['programme prévu', 'programmes prévus'],
      consigne: 'Quelle sera la valeur de la variable « énergie » à la fin ?',
      regles: ['Lis le programme et prévois la valeur <strong>finale</strong> de la variable « énergie ». Remplis la batterie jusqu’à cette valeur, puis lance le programme.', '« mettre » <strong>remplace</strong> la valeur, « ajouter » l’<strong>augmente</strong>. Tu as deux essais par programme.'],
      tour(api) {
        const S = MJ.Scr, blocs = programme(n++ % 8), pas = suivre(blocs), bon = pas[pas.length - 1].val;
        let val = 0, essais = 0, fini = false, occupe = false;
        const cases = Array.from({ length: MAX }, (_, i) => h('button', { class: 'rov-cell', type: 'button', 'aria-label': String(i + 1), onclick: () => choisir(val === i + 1 ? i : i + 1) }));
        const affiche = h('strong', { class: 'rov-valeur', 'aria-live': 'polite' });
        const montrer = (x, cl = '') => { cases.forEach((c, i) => { c.className = `rov-cell${i < x ? ' rov-plein' : ''}${cl ? ' ' + cl : ''}`; }); affiche.textContent = x; };
        const choisir = x => { if (fini || occupe) return; val = Math.max(0, Math.min(MAX, x)); sound('pop'); montrer(val); };
        const script = h('div', { class: 'ar-defile rov-centre', html: S.script([{ op: 'drapeau' }, ...blocs]) }), els = [...script.querySelectorAll('.sb-var')];
        const suivi = h('p', { class: 'rov-suivi' });
        const lire = fin => {   // exécution bloc après bloc
          let k = 0; suivi.innerHTML = '';
          const etape = () => {
            els.forEach(e => e.classList.remove('rov-actif'));
            if (k >= pas.length) return fin();
            const { i, val: x } = pas[k++];
            els[i] && els[i].classList.add('rov-actif'); montrer(x); suivi.innerHTML += `${k > 1 ? ' → ' : ''}<b>${x}</b>`;
            api.plus(pas.length > 5 ? 520 : 700, etape);
          };
          etape();
        };
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || occupe || api.fini()) return;
          if (val !== bon && !essais++) {
            const vus = pas.slice(0, -1).some(p => p.val === val);
            return api.essai(vus ? 'La batterie passe bien par cette valeur, mais le programme n’est pas fini.' : 'Suis les blocs un par un, de haut en bas, et note la valeur après chacun.');
          }
          occupe = true; go.disabled = true; reglage.remove(); api.info.innerHTML = 'Le programme s’exécute…';
          const ok = val === bon;
          lire(() => { fini = true; montrer(bon, ok ? 'rov-juste' : 'rov-rate'); const why = `L’énergie vaut ${bon} à la fin.`; ok ? api.bon(why) : api.faux(why); go.remove(); api.continuer(); });
        } }, 'Lancer le programme');
        const reglage = h('div', { class: 'rj-boutons' }, h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': 'Un de moins', onclick: () => choisir(val - 1) }, '−'), h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': 'Un de plus', onclick: () => choisir(val + 1) }, '+'));
        api.stage.replaceChildren(h('div', { class: 'rov-2col' }, h('div', { class: 'rov-panneau' }, h('p', { class: 'rov-etiq' }, 'Programme'), script),
          h('div', { class: 'rov-panneau rov-milieu' }, h('p', { class: 'rov-etiq' }, 'énergie = ', affiche), h('div', { class: 'rov-accu' }, h('div', { class: 'rov-cells' }, ...cases)), reglage, suivi, h('img', { class: 'rov-perso', src: art.img.sillon, alt: '' }))), go);
        montrer(0);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rov-batterie'] = mount;
})(window.MJ);
