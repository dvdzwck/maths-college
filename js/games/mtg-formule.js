/* Mini-jeu « L'atelier de couture » (4e · proportionnalité et fonctions, partie III : produire une formule).
   On coud la formule sur la toile du ballon, étiquette par étiquette. Toutes les écritures égales sont acceptées (15 + 5 × x = x × 5 + 15).
   Jeu de réflexion : 8 ballons sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound, glisser } = MJ.U;
  let sac = [];
  const tirer = () => { if (!sac.length) sac = shuffle(MJ.Montg.SITUATIONS); return sac.pop(); };
  /* Lit une suite d'étiquettes ; renvoie null si la formule est mal construite (deux signes à la suite, signe au bout, deux nombres collés) */
  function lire(E, mots) {
    const signe = m => '+−×÷'.includes(m);
    if (!mots.length || mots.some((m, i) => (i % 2 === 1) !== signe(m)) || signe(mots[mots.length - 1])) return null;
    const L = MJ.Lit.lire(mots.join(' ')); if (!L) return null;
    return { juste: MJ.Lit.egales(L, MJ.Lit.lire(E.e)), en2: MJ.Lit.valeurDe(mots.join(' '), { x: 2 }), vrai2: MJ.Lit.valeurDe(E.e, { x: 2 }) };
  }

  function mount(root, { art, scoreId, backHref }) {
    const M = MJ.Montg, nb = MJ.Prop.nb;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mtg-stage', titre: 'L’atelier de couture', bouton: '🧵 Enfiler l’aiguille', titreFin: 'Tous les ballons sont cousus !', unite: ['formule bien cousue', 'formules bien cousues'],
      consigne: 'Lis l’histoire, puis couds la formule sur le ballon.',
      regles: ['Chaque histoire donne une grandeur <strong>en fonction de</strong> <i class="m-var">x</i>.', 'Touche les étiquettes dans l’ordre, ou glisse-les sur le ballon. Touche une étiquette cousue pour l’enlever. Attention, certaines ne servent pas ! Tu as deux essais.'],
      tour(api) {
        const E = tirer(), pieces = shuffle([...E.jeu, ...E.plus]).map((t, id) => ({ t, id })); let cousues = [], essais = 0, fait = false;
        const toile = h('div', { class: 'mtg-toile', 'aria-label': 'Formule cousue' }), banque = h('div', { class: 'mtg-banque' });
        const ok = h('button', { class: 'btn', type: 'button', onclick: valider }, '🧵 Coudre');
        const txt = t => (t === 'x' ? '<i class="m-var">x</i>' : t);
        const dit = t => ({ '+': 'plus', '−': 'moins', '×': 'multiplié par', '÷': 'divisé par' }[t] || t);
        const ajouter = p => { if (fait || api.fini() || cousues.includes(p)) return; cousues.push(p); sound('pop'); montrer(); };
        function montrer() {
          toile.classList.remove('mtg-ko');
          toile.replaceChildren(...(cousues.length ? cousues.map(p => h('button', { class: 'mtg-piece', type: 'button', 'aria-label': `Enlever ${dit(p.t)}`, html: txt(p.t), onclick: () => { if (fait) return; cousues = cousues.filter(q => q !== p); sound('flip'); montrer(); } })) : [h('span', { class: 'mtg-vide' }, 'la formule')]));
          banque.replaceChildren(...pieces.map(p => {
            const pris = cousues.includes(p), b = h('button', { class: `mtg-piece${pris ? ' mtg-pris' : ''}`, type: 'button', disabled: pris, 'aria-label': dit(p.t), html: txt(p.t) });
            if (!pris) glisser(b, { cibles: () => [toile], poser: () => ajouter(p), toucher: () => ajouter(p) });
            return b;
          }));
        }
        function valider() {
          if (fait || api.fini()) return;
          const R = lire(E, cousues.map(p => p.t));
          if (!R) { api.info.textContent = cousues.length ? 'Cette formule ne se lit pas : il faut un signe entre deux nombres, et pas de signe tout seul au bout.' : 'Couds d’abord des étiquettes sur le ballon.'; toile.classList.add('mtg-ko'); return; }
          const why = `${E.why} La formule est ${M.f(E.jeu.join(' '))}${E.prop ? ' : c’est une situation de proportionnalité.' : '.'}`;
          if (!R.juste && !essais++) {
            toile.classList.add('mtg-ko');
            return api.essai(R.en2 !== R.vrai2 ? `Teste avec ${M.f('x = 2')} : ta formule donne ${nb(R.en2)}, mais on doit trouver ${nb(R.vrai2)}.` : 'Ta formule marche pour x = 2, mais pas pour les autres valeurs de x.');
          }
          fait = true; ok.remove(); banque.remove();
          if (!R.juste) { cousues = E.jeu.map((t, id) => ({ t, id: `c${id}` })); montrer(); }
          toile.classList.add(R.juste ? 'mtg-cousu' : 'mtg-corrige'); toile.querySelectorAll('button').forEach(b => { b.disabled = true; });
          R.juste ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        montrer();
        api.stage.replaceChildren(h('div', { class: 'mtg-ligne' }, h('img', { class: 'mtg-perso', src: art.img.mouton, alt: '' }), h('p', { class: 'mtg-histoire', html: E.txt })), toile, banque, ok, M.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mtg-formule'] = mount;
  Object.assign(mount, { lire });   // pour les vérifications
})(window.MJ);
