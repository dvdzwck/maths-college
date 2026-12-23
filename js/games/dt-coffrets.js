/* Mini-jeu « Les perles retrouvées » (5e · chapitre 12, partie I) : on range n perles par paquets de b dans des écrins.
   Combien d'écrins pleins ? combien de perles restent ? ou : combien d'écrins faut-il pour tout ranger ?
   Les écrins se remplissent après la réponse, y compris quand elle est fausse. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;
  const O = '#2a1f1a';
  const perle = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="${O}" stroke-width="1.6"/>`;

  /* Les n perles : k écrins (b places chacun), le reste en vrac à la suite */
  function dessin(n, b, k) {
    const L = window.innerWidth < 600 ? 324 : 624, vracLigne = L > 400 ? 40 : 20;
    const cols = Math.min(5, b), lg = Math.ceil(b / cols), W = cols * 13 + 10, H = lg * 13 + 10, parLigne = Math.max(1, Math.floor((L - 4) / (W + 10)));
    let s = '', y = 4, mis = 0;
    for (let i = 0; i < k; i++) {
      const X = 4 + (i % parLigne) * (W + 10), Y = 4 + Math.floor(i / parLigne) * (H + 10);
      s += `<g class="dt-ecrin" style="animation-delay:${i * 60}ms"><rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="6" fill="#8c2f39" stroke="${O}" stroke-width="2.5"/>`;
      for (let j = 0; j < b; j++) {
        const px = X + 11.5 + (j % cols) * 13, py = Y + 11.5 + Math.floor(j / cols) * 13;
        s += mis < n ? perle(px, py) : `<circle cx="${px}" cy="${py}" r="4.5" fill="#5f1c25"/>`;
        mis++;
      }
      s += '</g>'; y = Y + H + 12;
    }
    const vrac = Math.max(0, n - mis);
    for (let j = 0; j < vrac; j++) s += perle(12 + (j % vracLigne) * 15, y + 9 + Math.floor(j / vracLigne) * 15);
    const haut = y + (vrac ? Math.ceil(vrac / vracLigne) * 15 + 6 : 0);
    return `<svg viewBox="0 0 ${L} ${haut}" role="img" aria-label="${k} écrins de ${b} perles, ${vrac} perles à côté">${s}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dt-stage', serie: 8, titre: 'Les perles retrouvées', bouton: '📿 Ranger les perles', titreFin: 'Tout est rangé !', unite: ['rangement réussi', 'rangements réussis'],
      regles: ['La police a retrouvé des perles volées. On les range dans des <strong>écrins pleins</strong>, tous de la même taille.',
        'Trouve le nombre d’écrins et le nombre de perles qui restent : c’est une division euclidienne !'],
      tour(api) {
        num++;
        const b = rand(4, 10), q = rand(4, 10), tout = num % 4 === 3, r = !tout && num % 4 === 1 ? 0 : rand(1, b - 1), n = b * q + r;
        const champ = (nom, id) => h('label', { class: 'dt-champ' }, h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 4, id }), ' ' + nom);
        const c1 = champ(tout ? 'écrins en tout' : 'écrins pleins', 'dt-q'), c2 = tout ? null : champ('perles qui restent', 'dt-r');
        const plan = h('div', { class: 'dt-perles', html: dessin(n, b, 0) });
        const btn = h('button', { class: 'btn', type: 'submit' }, 'Ranger !');
        const form = h('form', { class: 'dt-form' }, c1, c2, btn);
        let essais = 0;
        const lire = c => { const t = c.querySelector('input').value.replace(/\s/g, ''); return /^\d+$/.test(t) ? Number(t) : null; };
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (api.fini() || btn.disabled) return;
          const x = lire(c1), y = tout ? 0 : lire(c2);
          if (x == null || y == null) { api.info.textContent = 'Écris un nombre entier dans chaque case.'; return; }
          essais++;
          const ok = tout ? x === q + 1 : x === q && y === r;
          const egal = `${n} = ${b} × ${q} + ${r}`;
          const fin = () => { btn.disabled = true; form.querySelectorAll('input').forEach(i => { i.readOnly = true; }); btn.remove(); api.continuer(); };
          if (ok) {
            plan.innerHTML = dessin(n, b, x);
            api.bon(tout ? `${egal} : ${q} écrins ne suffisent pas, il en faut ${q + 1}.` : `${egal}${r === 0 ? ` : le reste est nul, donc ${n} est divisible par ${b}.` : `, avec ${r} &lt; ${b}.`}`);
            fin();
          } else if (essais === 1) {
            plan.innerHTML = dessin(n, b, Math.min(x, 12));
            const vrai = tout ? q + 1 : q;
            api.essai(x > vrai ? (x > 12 ? 'C’est beaucoup trop d’écrins.' : tout ? 'Un écrin resterait vide.' : `${b} × ${x} = ${b * x} : il n’y a pas assez de perles pour remplir ${x} écrins.`)
              : x < vrai ? (tout ? `Avec ${x} écrins, on range ${b * x} perles : il en reste dehors.` : `Avec ${x} écrins pleins, il reste ${n - b * x} perles : tu peux encore remplir un écrin.`)
                : `Le nombre d’écrins est bon. ${b} × ${q} = ${b * q} : combien de perles restent ?`);
          } else {
            c1.querySelector('input').value = tout ? q + 1 : q; if (c2) c2.querySelector('input').value = r;
            plan.innerHTML = dessin(n, b, tout ? q + 1 : q);
            api.faux(`${egal}${tout ? ` : il faut ${q + 1} écrins pour tout ranger` : ''}.`); fin();
          }
        });
        api.stage.replaceChildren(
          h('div', { class: 'dt-ordre', html: tout ? `On range <strong>${n} perles</strong> dans des écrins de <strong>${b}</strong>. Combien d’écrins faut-il pour <strong>toutes</strong> les ranger ?` : `On range <strong>${n} perles</strong> dans des écrins de <strong>${b}</strong>.` }),
          h('div', { class: 'dt-ligne' }, h('img', { src: art.img[num % 2 ? 'coffre' : 'collier'], alt: '', class: 'dt-petit' }), form), plan);
        c1.querySelector('input').focus({ preventScroll: true });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dt-coffrets'] = mount;
})(window.MJ);
