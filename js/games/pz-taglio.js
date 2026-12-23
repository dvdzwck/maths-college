/* Mini-jeu « La pizza al taglio » (4e · fractions, partie III : la part de la part).
   Il reste une fraction de la pizza (les colonnes garnies). Un client en prend une fraction : on règle le nombre de lignes,
   on touche les lignes à servir, puis on écrit la fraction de la pizza ENTIÈRE. C'est le dessin du produit de deux fractions.
   Jeu de réflexion : 8 clients sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, sound } = MJ.U;
  const RESTES = [[4, 5], [3, 4], [2, 3], [3, 5], [1, 2], [2, 5]], PRISES = [[2, 3], [1, 2], [1, 3], [3, 4], [1, 4], [2, 5]];

  function tirer() { const r = pick(RESTES); let p; do p = pick(PRISES); while (p[0] === r[0] && p[1] === r[1]); return { r, p, res: MJ.Piz.pro(p, r), n: p[0] * r[0], d: p[1] * r[1] }; }

  function mount(root, { art, scoreId, backHref }) {
    const P = MJ.Piz; let avant = '';
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'pz-stage', titre: 'La pizza al taglio', bouton: '🍕 Au comptoir !', titreFin: 'Tous les clients sont servis !', unite: ['client bien servi', 'clients bien servis'],
      consigne: 'Coupe la pizza en lignes, touche les lignes à servir, puis écris la fraction de la pizza entière.',
      regles: ['« Al taglio », c’est la pizza vendue à la coupe. Une partie est déjà vendue : seules les colonnes <strong>garnies</strong> restent.', 'Règle le nombre de <strong>lignes</strong>, touche celles que le client prend, puis écris quelle fraction de la pizza <strong>entière</strong> il emporte.'],
      tour(api) {
        let E; do E = tirer(); while (`${E.r}/${E.p}` === avant); avant = `${E.r}/${E.p}`;
        let lig = 1, essais = 0, fait = false; const prises = new Set(), [n, d] = E.r, [p, q] = E.p;
        const vue = h('div', { class: 'pz-comptoir' }), nb = h('b', { 'aria-live': 'polite' }, '1');
        const trace = () => { vue.innerHTML = P.taglio(d, lig, n, [...prises], { W: 460, H: 260 }); nb.textContent = lig; };
        const regle = k => { if (fait || api.fini()) return; lig = Math.max(1, Math.min(6, lig + k)); prises.clear(); sound('flip'); trace(); };
        vue.addEventListener('pointerdown', e => {
          if (fait || api.fini()) return;
          const b = vue.querySelector('svg').getBoundingClientRect(), l = Math.floor((e.clientY - b.top) / b.height * lig);
          if (l < 0 || l >= lig) return;
          prises.has(l) ? prises.delete(l) : prises.add(l); sound('pop'); trace();
        });
        const pas = (t, k, dit) => h('button', { class: 'pz-rond', type: 'button', 'aria-label': dit, onclick: () => regle(k) }, t);
        const champ = h('input', { class: 'pz-saisie', autocomplete: 'off', size: 6, placeholder: '?/?', 'aria-label': 'Fraction de la pizza entière' });
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
        champ.addEventListener('input', () => champ.classList.remove('ko'));
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Servir');
        const bas = h('div', { class: 'pz-boutons' }, h('label', { class: 'pz-champ' }, h('span', {}, 'Il emporte'), champ, h('span', {}, 'de la pizza entière')), btn);
        const lignes = h('div', { class: 'pz-boutons' }, h('span', { class: 'pz-mot' }, 'Lignes :'), pas('−', -1, 'Une ligne de moins'), nb, pas('+', 1, 'Une ligne de plus'));
        function valider() {
          if (fait || api.fini()) return;
          if (!champ.value.trim()) { api.info.textContent = 'Écris la fraction de la pizza entière avant de servir.'; return; }
          const coupe = prises.size * q === p * lig && prises.size > 0, V = P.rep(E.res, { msgs: { [`${E.n}/${n * q}`]: 'Compte toutes les parts de la pizza entière, même celles déjà vendues.' } }).check(champ.value), ok = coupe && V.ok;
          if (!ok && !essais++) {
            champ.classList.toggle('ko', !V.ok);
            return api.essai(!coupe ? `Pour prendre les ${P.ecr(E.p)}, coupe en ${q} lignes et touche ${p} ligne${p > 1 ? 's' : ''}.${V.ok ? ' Ta fraction est bonne.' : ''}` : `La coupe est bonne. ${V.msg || `Compte les parts rouges, puis toutes les parts : ${d} × ${q}.`}`);
          }
          fait = true; lig = q; prises.clear(); for (let i = 0; i < p; i++) prises.add(i); trace();
          champ.value = V.ok ? champ.value : P.txt(E.res); champ.readOnly = true; champ.classList.remove('ko'); champ.classList.add(V.ok ? 'ok' : 'corrige');
          btn.remove(); lignes.remove();
          const why = `${P.etPro(E.p, E.r)} : ${E.n} part${E.n > 1 ? 's' : ''} sur ${E.d}.`;
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        trace();
        api.stage.replaceChildren(h('div', { class: 'pz-ligne' }, h('img', { class: 'pz-perso', src: art.img.roulette, alt: '' }), h('div', { class: 'pz-bon', html: `<small>Il reste ${P.ecr(E.r)} de la pizza (partie garnie).</small><strong>Le client prend ${P.ecr(E.p)} de ce reste.</strong>` })), vue, lignes, bas, P.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pz-taglio'] = mount;
  MJ.GAMES['pz-taglio'].tirer = tirer;   // pour les vérifications
})(window.MJ);
