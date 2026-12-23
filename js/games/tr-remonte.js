/* Mini-jeu « Le remonte-pente » (3e · trigonométrie, partie II : choisir le bon rapport).
   Un côté connu, un côté cherché, un angle : on choisit cos, sin ou tan, puis on touche les deux côtés du rapport sur le triangle.
   Aucun calcul. Série de 6 pentes, sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const ROLES = { cos: ['adj', 'hyp'], sin: ['opp', 'hyp'], tan: ['opp', 'adj'] };
  const NOM = { hyp: 'l’hypoténuse', adj: 'le côté adjacent', opp: 'le côté opposé' };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'rj-stage', titre: 'Le remonte-pente', bouton: '⛷️ Préparer les perches', titreFin: 'Les pistes sont ouvertes !', unite: ['pente équipée', 'pentes équipées'],
      consigne: 'Choisis d’abord cos, sin ou tan.',
      regles: ['Repère le côté connu et le côté cherché, puis choisis <strong>cos</strong>, <strong>sin</strong> ou <strong>tan</strong>.', 'Touche ensuite sur le triangle le côté du haut du rapport, puis celui du bas. Il n’y a rien à calculer.'],
      tour(api) {
        const { triangle, fig, ang, v, rap } = MJ.Trigo;
        if (!sac.length) sac = shuffle(['cos', 'sin', 'tan', 'cos', 'sin', 'tan']);
        const f = sac.pop(), roles = ROLES[f], t = triangle(), X = pick([t.E, t.F]), A = t.angle(X), forme = { rot: pick([0, 90, 180, 270]), flip: Math.random() < .5, a: rand(4, 6), b: rand(3, 5) };
        const cle = { hyp: 'h', adj: A.cle.adj, opp: A.cle.opp }, cotes = { [cle.hyp]: A.hyp, [cle.adj]: A.adj, [cle.opp]: A.opp }, roleDe = k => Object.keys(cle).find(r => cle[r] === k);
        const [cherche, connu] = shuffle(roles), labels = { [cle[cherche]]: '?', [cle[connu]]: `${rand(2, 12) * 10} m` };
        let essais = 0, fini = false, choisis = null;
        const vue = h('div', { class: 'rj-plan tr-pente' }), ligne = h('div', { class: 'rj-formule' }), aide = h('div', { class: 'rj-question' });
        const rate = msg => { if (!essais++) { api.essai(msg); return false; } terminer(false); return true; };
        function dessiner(couleurs = {}) {
          vue.innerHTML = fig({ t, ...forme, angle: X, cotes: labels, clic: true, fs: 20, couleurs });
          vue.querySelectorAll('.tr-cote').forEach(g => g.addEventListener('click', () => toucher(g.dataset.cote)));
        }
        function formule() {
          const case_ = i => `<span class="rj-case">${choisis && choisis[i] ? v(choisis[i]) : '…'}</span>`;
          ligne.innerHTML = choisis ? `${f} ${ang(A.nom)} = <span class="rj-frac">${case_(0)}${case_(1)}</span>` : '';
        }
        const boutons = h('div', { class: 'fo-choix' }, ['cos', 'sin', 'tan'].map(g => h('button', {
          class: 'fo-rep', type: 'button', onclick: e => {
            if (fini || choisis || e.currentTarget.disabled) return;
            if (g !== f) { e.currentTarget.classList.add('fo-mauvais'); e.currentTarget.disabled = true; return rate(`On connaît ${NOM[connu]} et on cherche ${NOM[cherche]}.`); }
            choisis = []; boutons.remove(); formule(); suite();
          }
        }, g)));
        const suite = () => { aide.innerHTML = `Touche le côté <strong>${choisis.length ? 'du bas' : 'du haut'}</strong> du rapport.`; };
        function toucher(k) {
          if (fini || !choisis || api.fini()) return;
          const role = roles[choisis.length];
          if (k !== cle[role]) return rate(`${f} = ${{ cos: 'adjacent / hypoténuse', sin: 'opposé / hypoténuse', tan: 'opposé / adjacent' }[f]}. Tu as touché ${NOM[roleDe(k)]}.`);
          choisis.push(cotes[k]); MJ.U.sound('pop'); formule();
          choisis.length === 2 ? terminer(true) : suite();
        }
        function terminer(ok) {
          fini = true; choisis = roles.map(r => cotes[cle[r]]); boutons.remove(); aide.remove(); formule();
          dessiner({ [cle[roles[0]]]: '#d6336c', [cle[roles[1]]]: '#1c7ed6' });
          const why = `Les deux côtés utiles sont ${NOM[roles[0]]} et ${NOM[roles[1]]} : ${f} ${ang(A.nom)} = ${rap(...choisis)}.`;
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        aide.innerHTML = `${v(t.D + t.E + t.F)} est rectangle en ${v(t.D)}. On cherche ${v(cotes[cle[cherche]])}.`;
        api.stage.replaceChildren(aide, h('div', { class: 'rj-ligne' }, vue, h('img', { class: 'rj-perso', src: art.img.skieur, alt: '' })), ligne, boutons);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['tr-remonte'] = mount;
})(window.MJ);
