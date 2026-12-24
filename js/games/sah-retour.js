/* Mini-jeu « Le chemin du retour » (4e · équations, partie II : l'inconnue dans un seul membre).
   La caravane est partie de la tente x ; à chaque étape, une opération. On connaît le nombre à l'arrivée.
   Pour retrouver x, on revient sur ses pas avec les opérations contraires, en commençant par la dernière.
   Jeu de réflexion : 8 pistes, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const TYPES = ['add', 'mul', 'deux', 'div', 'deux', 'par', 'quot', 'deux'];

  /* Réponses de l'étape i (on défait l'opération i) : la bonne et ses pièges */
  function choix(P, i) {
    const { CONTRAIRE } = MJ.Cara, [o, k] = P.ops[i], bon = [CONTRAIRE[o], k], L = [[o, k]], autre = P.ops[1 - i];
    if (autre) L.push([CONTRAIRE[autre[0]], autre[1]]);
    L.push(['+−'.includes(o) ? '÷' : '−', k], ['+−'.includes(o) ? '×' : '+', k]);
    const FAIRE = { '+': (x, y) => x + y, '−': (x, y) => x - y, '×': (x, y) => x * y, '÷': (x, y) => x / y };
    const juste = ([s, y]) => FAIRE[s](P.val[i + 1], y) === P.val[i];                      // un piège qui tomberait juste par hasard est écarté
    const vus = new Set([bon.join('')]), out = [{ op: bon, bon: true }];
    L.forEach(op => { if (out.length < 4 && !vus.has(op.join('')) && !juste(op)) { vus.add(op.join('')); out.push({ op }); } });
    return shuffle(out);
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sah-stage', titre: 'Le chemin du retour', bouton: '👣 Suivre les traces', unite: ['retour réussi', 'retours réussis'], titreFin: 'Toute la caravane est rentrée !',
      consigne: 'Quelle opération permet de revenir à la tente précédente ?',
      regles: ['La caravane est partie de la tente <strong>x</strong>. Entre deux tentes, une opération. À l’arrivée, on connaît le nombre.', 'Reviens sur tes pas : choisis chaque fois l’opération <strong>contraire</strong>, jusqu’à la tente x.'],
      tour(api) {
        const P = MJ.Cara.chemin(TYPES[n++ % 8]), { nb } = MJ.Aff, fin = P.ops.length;
        let ici = fin, rates = 0;
        const piste = h('div', { class: 'sah-piste' }), notes = h('ul', { class: 'sah-notes', 'aria-live': 'polite' }), zone = h('div', { class: 'sah-choix' });
        const dessiner = () => {
          piste.innerHTML = '';
          for (let i = 0; i <= fin; i++) {
            if (i) piste.append(h('div', { class: `sah-etape${i > ici ? ' sah-faite' : ''}` }, h('span', { class: 'sah-aller' }, `${P.ops[i - 1][0]} ${P.ops[i - 1][1]}`), h('span', { class: 'sah-traces', 'aria-hidden': 'true' }, i > ici ? '⟵' : '⟶'), h('span', { class: 'sah-revient' }, i > ici ? `${MJ.Cara.CONTRAIRE[P.ops[i - 1][0]]} ${P.ops[i - 1][1]}` : '')));
            piste.append(h('div', { class: `sah-tente${i === ici ? ' sah-ici' : ''}` }, i === ici ? h('img', { src: art.img.chameau, alt: 'Babouche est ici' }) : null,
              h('div', { html: art.tente(['#c8452f', '#1f7f8c', '#e0a12b'][i], i ? '' : 'x') }), h('strong', {}, i >= ici ? nb(P.val[i]) : '?')));
          }
        };
        const reculer = () => {
          const [o, k] = P.ops[ici - 1], c = MJ.Cara.CONTRAIRE[o];
          notes.append(h('li', {}, `${nb(P.val[ici])} ${c} ${k} = ${nb(P.val[ici - 1])}`)); ici--; dessiner();
        };
        const etape = () => {
          zone.innerHTML = '';
          choix(P, ici - 1).forEach(r => {
            const b = h('button', { type: 'button', class: 'fo-rep' }, `${r.op[0]} ${r.op[1]}`);
            b.addEventListener('click', () => {
              if (api.fini() || b.disabled) return;
              const [o, k] = P.ops[ici - 1], regle = `Pour défaire « ${o} ${k} », on fait « ${MJ.Cara.CONTRAIRE[o]} ${k} ».`;
              if (!r.bon) {
                b.disabled = true; b.classList.add('fo-mauvais');
                if (!rates++) return api.essai(P.ops.length > 1 && ici === fin ? 'On défait d’abord la dernière opération, avec son contraire.' : 'Quel est le contraire de cette opération ?');
                while (ici) reculer();
                zone.innerHTML = ''; api.faux(`${regle} La solution est ${nb(P.s)}.`); return api.continuer();
              }
              reculer();
              if (ici) { sound('pop'); api.info.innerHTML = `<strong>Oui !</strong> ${regle} Encore une étape.`; return etape(); }
              zone.innerHTML = ''; api.bon(`${regle} On retrouve x = ${nb(P.s)}.`); api.continuer();
            });
            zone.append(b);
          });
        };
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'sah-calcul', html: P.texte }), piste, notes, zone, MJ.Cara.echo(api));
        dessiner(); etape();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sah-retour'] = mount;
  Object.assign(mount, { TYPES, choix });
})(window.MJ);
