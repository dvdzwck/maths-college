/* Mini-jeu « Le bon de commande » (4e · fractions, partie V : enchaîner les opérations).
   Un calcul à deux opérations arrive en cuisine : on touche l'opération à faire en premier, on choisit son résultat
   (le calcul raccourcit), puis on termine. Jeu de réflexion : 6 commandes sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  let sac = [];

  /* Erreurs prévues pour a o b */
  function erreurs(a, o, b, r) {
    const P = MJ.Piz;
    return o === '×' ? P.fauxPro({ a, b, r }) : o === '÷' ? P.fauxQuo({ a, b, r }) : P.fauxSom({ a, b, s: o === '+' ? 1 : -1, r });
  }

  function mount(root, { content, art, scoreId, backHref }) {
    const P = MJ.Piz;
    const props = (a, o, b, r) => shuffle([{ html: P.ecr(r), bon: true }, ...erreurs(a, o, b, r).map(x => ({ html: P.ecr(x.v), indice: x.indice || 'Refais le calcul étape par étape.' }))]);
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'pz-stage', titre: 'Le bon de commande', bouton: '📜 Première commande', titreFin: 'Le service est terminé !', unite: ['commande parfaite', 'commandes parfaites'],
      consigne: 'Touche le signe de l’opération à faire en premier.',
      regles: ['Chaque commande contient <strong>deux opérations</strong>. Touche le signe de celle qu’il faut faire <strong>en premier</strong>.', 'Priorités : d’abord les <strong>parenthèses</strong>, puis × et ÷, enfin + et −. Choisis ensuite le résultat de chaque étape.'],
      tour(api) {
        if (!sac.length) sac = shuffle(content.EXPR);
        const x = sac.pop(), R = content.derouler(x), premier = x.paren ? 1 : 2; let etape = 1, rates = 0;
        const aide = h('p', { class: 'pz-aide' }, 'Étape 1 : quelle opération fait-on en premier ?'), lignes = h('div', { class: 'pz-note' }), bas = h('div', { class: 'pz-zone' });
        const signe = (o, k) => { const b = h('button', { class: 'pz-op', type: 'button', 'aria-label': `Opération ${o}` }, o); b.addEventListener('click', () => toucher(k, b)); return b; };
        const morceau = t => h('span', { html: t }), o1 = signe(x.o1, 1), o2 = signe(x.o2, 2);
        const calcul = h('div', { class: 'pz-expr' }, x.paren ? morceau('(') : null, morceau(P.ecr(x.a)), o1, morceau(P.par(x.b)), x.paren ? morceau(')') : null, o2, morceau(P.par(x.c)));
        function toucher(k, b) {
          if (etape !== 1 || api.fini()) return;
          if (k !== premier) {
            const t = x.paren ? 'Les parenthèses passent avant tout.' : `${x.o2 === '×' ? 'La multiplication' : 'La division'} est prioritaire sur ${x.o1 === '+' ? 'l’addition' : 'la soustraction'}.`;
            b.classList.add('pz-non'); setTimeout(() => b.classList.remove('pz-non'), 500);
            if (!rates++) api.essai(t); else { sound('bad'); api.info.innerHTML = t; }
            return;
          }
          etape = 2; sound('pop'); b.classList.add('pz-oui'); o1.disabled = o2.disabled = true;
          api.info.innerHTML = '<strong>Oui, c’est elle !</strong> Quel est son résultat ?';
          aide.innerHTML = `Étape 2 : ${R.un} = ?`;
          const [a, o, c] = x.paren ? [x.a, x.o1, x.b] : [x.b, x.o2, x.c], L = props(a, o, c, R.i);
          const bts = L.map(r => { const bt = h('button', { class: 'fo-rep', type: 'button', html: r.html }); bt.addEventListener('click', () => {
            if (etape !== 2 || api.fini()) return;
            if (!r.bon) { bt.disabled = true; bt.classList.add('fo-mauvais'); if (!rates++) api.essai(r.indice); else { sound('bad'); api.info.innerHTML = r.indice; } return; }
            etape = 3; sound('pop'); finir();
          }); return bt; });
          bas.replaceChildren(h('div', { class: 'fo-choix pz-quatre' }, bts));
        }
        function finir() {
          const [a, o, c] = x.paren ? [R.i, x.o2, x.c] : [x.a, x.o1, R.i];
          lignes.append(h('div', { class: 'pz-expr pz-court', html: `= ${P.calc(P.ecr(a), o, P.par(c))}` }));
          api.info.innerHTML = 'Il ne reste qu’une opération : termine le calcul.'; aide.textContent = 'Étape 3 : choisis le résultat final.';
          const E = MJ.Explo.essais(api, props(a, o, c, R.r), { classe: 'pz-quatre', pourquoi: `${content.ecrire(x)} = ${R.t}.`, fin: () => { lignes.append(h('div', { class: 'pz-expr pz-court', html: `= ${P.ecr(R.r)}` })); } });
          bas.replaceChildren(E.el);
        }
        lignes.append(calcul);
        api.stage.replaceChildren(aide, h('div', { class: 'pz-ligne' }, h('img', { class: 'pz-perso', src: art.img.pizzaiolo, alt: '' }), lignes), bas, P.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pz-commande'] = mount;
  MJ.GAMES['pz-commande'].erreurs = erreurs;   // pour les vérifications
})(window.MJ);
