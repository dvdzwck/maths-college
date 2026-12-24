/* Mini-jeu « La moyenne piège » (4e · vitesses, partie I ; exercice 5 de la leçon).
   Un cycliste monte un col puis le redescend. Durée de la montée, durée de la descente, puis vitesse moyenne sur tout le trajet :
   ce n'est pas la moyenne des deux vitesses, et la bande des durées montre pourquoi. Jeu de réflexion : 6 cols, deux essais par ligne. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { duree, num, trouDuree, nb } = MJ.Vit;
  /* [longueur de la montée en km, vitesse en montée, vitesse en descente, durée de montée en min, durée de descente en min, vitesse moyenne] */
  const COLS = [[12, 12, 36, 60, 20, 18], [10, 10, 30, 60, 20, 15], [20, 20, 60, 60, 20, 30], [12, 12, 24, 60, 30, 16], [30, 15, 30, 120, 60, 20], [15, 15, 30, 60, 30, 20], [18, 12, 36, 90, 30, 18], [12, 8, 24, 90, 30, 12], [15, 10, 30, 90, 30, 15], [24, 12, 24, 120, 60, 16], [30, 20, 60, 90, 30, 30], [30, 30, 60, 60, 30, 40]];

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'vl-stage', titre: 'La moyenne piège', bouton: '⛰️ Attaquer le col', unite: ['col franchi', 'cols franchis'], titreFin: 'Tu es au sommet !',
      consigne: 'Calcule les deux durées, puis la vitesse moyenne.',
      regles: ['Un cycliste <strong>monte</strong> un col, puis le <strong>redescend</strong> plus vite. Quelle est sa vitesse moyenne sur tout le trajet ?', 'Attention : ce n’est <strong>pas</strong> la moyenne des deux vitesses. Divise la <strong>distance totale</strong> par la <strong>durée totale</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(COLS);
        const [d, a, b, m1, m2, v] = sac.pop(), T = m1 + m2;
        const LIGNES = [
          { q: `Durée de la montée : ${d} km à ${a} km/h`, J: trouDuree(m1 * 60), u: '', aide: `Durée = distance ÷ vitesse : ${d} ÷ ${a}.`, taille: 9 },
          { q: `Durée de la descente : ${d} km à ${b} km/h`, J: trouDuree(m2 * 60), u: '', aide: `En 60 min, il descendrait ${b} km. Combien de temps pour ${d} km ?`, taille: 9 },
          { q: `Vitesse moyenne : ${2 * d} km en ${duree(T * 60)}`, J: num(v, 'km/h', { [(a + b) / 2]: 'C’est le piège : il passe plus de temps à monter.' }), u: 'km/h', aide: `${duree(T * 60)}, c’est combien de fois ${m2} min ? Trouve la distance pour 60 min.`, taille: 5 }
        ];
        let i = 0, rate = false;
        const lignes = h('div', { class: 'vl-lignes' }), bande = h('div', { class: 'vl-bande', 'aria-hidden': 'true' });
        const montrer = () => { bande.innerHTML = ''; bande.append(h('i', { class: 'vl-monte', style: `flex:${m1}` }, `↗ ${duree(m1 * 60)}`)); if (i > 1) bande.append(h('i', { class: 'vl-descend', style: `flex:${m2}` }, `↘ ${duree(m2 * 60)}`)); else bande.append(h('i', { class: 'vl-vide', style: `flex:${m2}` })); };
        const poser = () => {
          const L = LIGNES[i]; let rates = 0;
          const c = h('input', { class: 'q-trou', size: L.taille, autocomplete: 'off', autocapitalize: 'off', 'aria-label': L.q, inputmode: i === 2 ? 'decimal' : 'text' });
          const bt = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider');
          c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
          c.addEventListener('input', () => c.classList.remove('ko'));
          function valider() {
            if (api.fini() || c.readOnly) return;
            if (!c.value.trim()) { api.info.textContent = i === 2 ? 'Tape d’abord un nombre.' : 'Tape une durée avec son unité : 1 h, 20 min, 1 h 30 min…'; return; }
            const r = L.J.check(c.value);
            if (!r.ok) {
              if (/unité|Écris une durée/.test(r.msg || '')) { api.info.textContent = r.msg; return c.focus({ preventScroll: true }); }
              c.classList.add('ko');
              if (!rates++) { api.essai(r.msg || L.aide); return c.select(); }
              rate = true; c.value = L.J.rep; c.classList.replace('ko', 'corrige');
            } else c.classList.add('ok');
            c.readOnly = true; bt.remove(); i++;
            if (i < 3) { if (r.ok) sound('pop'); montrer(); api.info.textContent = r.ok ? 'Bien ! Ligne suivante.' : `La réponse était ${L.J.rep}. Continue avec elle.`; return poser(); }
            const why = `${2 * d} km en ${duree(T * 60)}, c’est ${nb(v)} km/h, et non ${nb((a + b) / 2)} km/h : il passe plus de temps dans la montée.`;
            rate ? api.faux(why) : api.bon(why); api.continuer();
          }
          lignes.append(h('div', { class: 'vl-ligne' }, h('span', {}, L.q, ' = '), c, L.u ? h('span', {}, L.u) : null, bt));
          c.focus({ preventScroll: true });
        };
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'vl-vue', html: MJ.Velo.col({ d: `${d} km`, v1: `${a} km/h`, v2: `${b} km/h` }) }), bande, lignes, MJ.Velo.echo(api));
        poser();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vl-col'] = mount;
  mount.COLS = COLS;
})(window.MJ);
