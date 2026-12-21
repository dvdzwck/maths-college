/* Mini-jeu « La mémoire du robot » (3e · Scratch, partie IV : utiliser une variable).
   Le robot de l’atelier garde des nombres dans ses boîtes-variables. Un script s’affiche (compteur, spirale carrée,
   escalier qui grandit, tirelire, « mettre » qui remplace la valeur, boucle qui double…) :
   l’élève prévoit, sans exécuter, la valeur finale d’une variable, la longueur tracée ou la position du robot.
   Après la réponse, le tableau « tour par tour » montre comment la variable a évolué.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  /* Chaque type renvoie { blocs, question, bon, faux: [...], tableau: { titres, lignes }, why } */
  const TYPES = [
    () => { // compteur
      const v = pick(['score', 'pièces', 'compteur']), a = pick([0, 5, 10, 20]), p = pick([2, 3, 5, 10]), k = pick([3, 4, 5, 6]);
      const bl = [{ op: 'mettre', v, n: a }, { op: 'repeter', n: k, corps: [{ op: 'ajouter', v, n: p }] }];
      const lignes = Array.from({ length: k }, (_, i) => [i + 1, a + (i + 1) * p]);
      return { bl, question: `Que vaut « ${v} » à la fin ?`, bon: a + k * p, faux: [k * p, a + p, a + (k - 1) * p, a * k + p], tableau: { titres: ['tour', v], lignes, debut: ['départ', a] }, why: `${a} + ${k} × ${p} = ${a + k * p}.` };
    },
    () => { // spirale : valeur finale de côté
      const k = pick([3, 4, 5, 6]), d0 = 10, p = 10;
      const bl = [{ op: 'mettre', v: 'côté', n: d0 }, { op: 'repeter', n: k, corps: [{ op: 'avancer', n: { v: 'côté' } }, { op: 'gauche', a: 90 }, { op: 'ajouter', v: 'côté', n: p }] }];
      const lignes = Array.from({ length: k }, (_, i) => [i + 1, `trace ${d0 + i * p}`, d0 + (i + 1) * p]);
      return { bl, question: 'Que vaut « côté » à la fin ?', bon: d0 + k * p, faux: [d0 + (k - 1) * p, k * p - p, d0 + (k + 1) * p, d0 * k], tableau: { titres: ['tour', 'côté tracé', 'côté ensuite'], lignes, debut: ['départ', '', d0] }, why: `La boucle ajoute 10 à chaque tour, ${k} fois : ${d0} + ${k} × 10 = ${d0 + k * p}.`, figure: true };
    },
    () => { // spirale : longueur tracée
      const k = pick([3, 4, 5]), d0 = pick([10, 20]), p = 10;
      const bl = [{ op: 'mettre', v: 'côté', n: d0 }, { op: 'repeter', n: k, corps: [{ op: 'avancer', n: { v: 'côté' } }, { op: 'droite', a: 90 }, { op: 'ajouter', v: 'côté', n: p }] }];
      const cotes = Array.from({ length: k }, (_, i) => d0 + i * p), L = cotes.reduce((s, x) => s + x, 0);
      return { bl, question: 'Quelle longueur le robot a-t-il tracée ?', bon: L, faux: [L + d0 + k * p, k * d0, cotes[k - 1] * k, L - cotes[k - 1]], unite: ' pas', tableau: { titres: ['tour', 'côté tracé', 'total tracé'], lignes: cotes.map((c, i) => [i + 1, c, cotes.slice(0, i + 1).reduce((s, x) => s + x, 0)]) }, why: `${cotes.join(' + ')} = ${L} pas.`, figure: true };
    },
    () => { // escalier : position finale
      const k = pick([2, 3, 4]), d0 = pick([10, 20]), p = 10;
      const bl = [{ op: 'aller', x: 0, y: 0 }, { op: 'mettre', v: 'marche', n: d0 }, { op: 'repeter', n: k, corps: [{ op: 'orienter', d: 0 }, { op: 'avancer', n: { v: 'marche' } }, { op: 'orienter', d: 90 }, { op: 'avancer', n: { v: 'marche' } }, { op: 'ajouter', v: 'marche', n: p }] }];
      const m = Array.from({ length: k }, (_, i) => d0 + i * p), t = m.reduce((s, x) => s + x, 0);
      const S = MJ.Scr;
      return { bl, question: 'Où le robot s’arrête-t-il ?', bon: S.pttxt(t, t), faux: [S.pttxt(t + d0 + k * p, t + d0 + k * p), S.pttxt(m[k - 1], m[k - 1]), S.pttxt(k * d0, k * d0), S.pttxt(t, 0)], tableau: { titres: ['marche', 'monte et avance de', 'position'], lignes: m.map((c, i) => { const s = m.slice(0, i + 1).reduce((a, b) => a + b, 0); return [i + 1, c, S.pttxt(s, s)]; }) }, why: `Il monte et avance de ${m.join(' + ')} = ${t} : ${S.pttxt(t, t)}.`, petit: true, figure: true };
    },
    () => { // tirelire
      const d0 = pick([1, 2, 3, 5]), k = pick([3, 4, 5]);
      const bl = [{ op: 'mettre', v: 'don', n: d0 }, { op: 'mettre', v: 'total', n: 0 }, { op: 'repeter', n: k, corps: [{ op: 'ajouter', v: 'total', n: { v: 'don' } }, { op: 'ajouter', v: 'don', n: 1 }] }, { op: 'dire', n: { v: 'total' } }];
      const dons = Array.from({ length: k }, (_, i) => d0 + i), tot = dons.reduce((s, x) => s + x, 0);
      return { bl, question: 'Quel nombre le robot dit-il ?', bon: tot, faux: [d0 * k, tot + d0 + k, d0 + k, dons[k - 1] * k], unite: ' €', tableau: { titres: ['semaine', 'don', 'total'], lignes: dons.map((d, i) => [i + 1, d, dons.slice(0, i + 1).reduce((s, x) => s + x, 0)]) }, why: `${dons.join(' + ')} = ${tot} €.` };
    },
    () => { // mettre remplace
      const a = pick([3, 4, 5]), b = pick([2, 6, 7]), c = pick([10, 20]);
      const bl = [{ op: 'mettre', v: 'n', n: a }, { op: 'ajouter', v: 'n', n: b }, { op: 'mettre', v: 'n', n: c }, { op: 'ajouter', v: 'n', n: a }];
      return { bl, question: 'Que vaut « n » à la fin ?', bon: c + a, faux: [a + b + c + a, a + b + a, c, a + b], tableau: { titres: ['instruction', 'n'], lignes: [['mettre à ' + a, a], ['ajouter ' + b, a + b], ['mettre à ' + c, c], ['ajouter ' + a, c + a]] }, why: `« mettre » remplace la valeur : ${a}, ${a + b}, puis ${c}, puis ${c} + ${a} = ${c + a}.` };
    },
    () => { // doubler
      const a = pick([1, 2, 3, 5]), k = pick([3, 4]);
      const bl = [{ op: 'mettre', v: 'graines', n: a }, { op: 'repeter', n: k, corps: [{ op: 'ajouter', v: 'graines', n: { v: 'graines' } }] }];
      const vals = Array.from({ length: k }, (_, i) => a * 2 ** (i + 1));
      return { bl, question: 'Que vaut « graines » à la fin ?', bon: vals[k - 1], faux: [a + k * a, a * k, vals[k - 1] / 2, a * 2 * k + a], tableau: { titres: ['tour', 'graines'], lignes: vals.map((v, i) => [i + 1, v]), debut: ['départ', a] }, why: `Ajouter « graines » à « graines », c’est doubler : ${[a, ...vals].join(' → ')}.` };
    },
    () => { // carré avec côté variable : combien de tours pour dépasser
      const d0 = pick([10, 20]), p = pick([10, 20]), k = pick([4, 5, 6]);
      const bl = [{ op: 'mettre', v: 'côté', n: d0 }, { op: 'repeter', n: k, corps: [{ op: 'ajouter', v: 'côté', n: p }] }, { op: 'repeter', n: 4, corps: [{ op: 'avancer', n: { v: 'côté' } }, { op: 'droite', a: 90 }] }];
      const c = d0 + k * p;
      return { bl, question: 'Quel est le périmètre du carré tracé ?', bon: 4 * c, faux: [4 * (c - p), 4 * d0, c, 4 * k * p], unite: ' pas', tableau: { titres: ['étape', 'côté'], lignes: [['départ', d0], [`après ${k} ajouts de ${p}`, c], ['périmètre', `4 × ${c} = ${4 * c}`]] }, why: `côté = ${d0} + ${k} × ${p} = ${c} ; périmètre 4 × ${c} = ${4 * c} pas.` }
    }
  ];

  function mount(root, { art, scoreId, backHref }) {
    const S = MJ.Scr;
    let sac = [];
    return MJ.Robot.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ro-mem', titre: 'La mémoire du robot', bouton: '🧠 Ouvrir la mémoire',
      consigne: 'Prévois sans exécuter : que contient la mémoire du robot à la fin ?', unite: ['bonne prévision', 'bonnes prévisions'],
      regles: ['Une <strong>variable</strong> est une boîte qui porte un nom et contient une valeur qui peut changer.',
        '« mettre … à » <strong>remplace</strong> la valeur ; « ajouter … à » l’<strong>augmente</strong>. Suis la boucle tour par tour !'],
      tour(api) {
        if (!sac.length) sac = shuffle(TYPES.map((_, i) => i));
        const Q = TYPES[sac.pop()]();
        const u = Q.unite || '';
        const fmt = x => (typeof x === 'number' ? S.fr(x) + u : x);
        const fauxOk = [...new Set(Q.faux.map(fmt))].filter(f => f !== fmt(Q.bon) && !/NaN|−/.test(f));
        const tab = h('div', { class: 'ro-mem-tab' });
        const montrerTableau = () => {
          const t = Q.tableau;
          let s = `<table class="ro-tab"><tr>${t.titres.map(x => `<th>${x}</th>`).join('')}</tr>`;
          if (t.debut) s += `<tr class="ro-tab-debut">${t.debut.map(x => `<td>${x}</td>`).join('')}</tr>`;
          s += t.lignes.map(l => `<tr>${l.map(x => `<td>${typeof x === 'number' ? S.fr(x) : x}</td>`).join('')}</tr>`).join('') + '</table>';
          tab.innerHTML = s;
          if (Q.figure) tab.insertAdjacentHTML('beforeend', S.figure(Q.bl.filter(b => b.op !== 'aller'), { d: Q.bl.some(b => b.op === 'aller') ? 90 : 90, classe: 'ro-fig-mem', label: 'Le tracé du robot' }));
          tab.classList.add('ro-visible');
        };
        const zone = MJ.Robot.choix([{ html: fmt(Q.bon), bon: true }, ...shuffle(fauxOk).slice(0, 3).map(f => ({ html: f, bon: false }))], bon => {
          if (api.fini()) return;
          montrerTableau();
          if (bon) { api.bon(Q.why); api.plus(2600, () => this.tour(api)); } else { api.faux(Q.why); api.plus(4200, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ro-pil ro-mem-grille' },
          h('div', { class: 'ro-prog-gauche' }, h('div', { class: 'ro-q-script', html: S.script(Q.bl, { petit: Q.petit }) })),
          h('div', { class: 'ro-mem-droite' },
            h('div', { class: 'ro-commande' }, art.img.gris ? h('img', { class: 'ro-mem-robot', src: art.img.gris, alt: '' }) : null, h('strong', {}, Q.question)),
            zone, tab)));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.memoire = mount;
})(window.MJ);
