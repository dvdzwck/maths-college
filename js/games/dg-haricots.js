/* Mini-jeu « Le haricot magique » (6e · chapitre 3, partie II) : trouver tous les diviseurs d'un nombre, par paires.
   On plante n haricots en rangées complètes : l'élève allume tous les nombres de rangées possibles. Chaque bon choix fait pousser une paire
   de feuilles (k et n ÷ k) ; quand toutes les paires sont là, le haricot atteint les nuages. Série de 6 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  const NOMBRES = [[16, 18, 20], [10, 15, 27], [28, 30, 32], [13, 17, 23, 29], [36, 40], [42, 45, 48]];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dg-stage', serie: 6, titre: 'Le haricot magique', bouton: '🌱 Planter !', titreFin: 'Les haricots touchent les nuages !', unite: ['haricot géant', 'haricots géants'],
      regles: ['Émeraude plante ses haricots en <strong>rangées complètes</strong>, toutes pareilles. S’il en reste un seul de côté, rien ne pousse !',
        'Allume <strong>tous</strong> les nombres de rangées possibles. Chacun fait pousser une <strong>paire de diviseurs</strong> : avec 2 rangées de 5, on trouve 2 et 5.'],
      tour(api) {
        const n = pick(NOMBRES[num++ % 6]), K = Math.floor(Math.sqrt(n)), bons = MJ.Mult.paires(n).map(p => p[0]), choisis = new Set();
        let essais = 0;
        const plante = h('div', { class: 'dg-plante' }), potagers = h('div', { class: 'dg-potagers' });
        const tri = () => [...choisis].sort((a, b) => a - b);
        const dessiner = () => { plante.innerHTML = art.haricot(n, tri().map(k => [k, '?', '#d5e8a4'])); };
        const touches = h('div', { class: 'dg-touches' }, Array.from({ length: K }, (_, i) => {
          const k = i + 1, bt = h('button', { type: 'button', class: 'dg-touche', 'aria-pressed': 'false', 'aria-label': `${k} rangée${k > 1 ? 's' : ''}` }, String(k));
          bt.addEventListener('click', () => {
            if (valider.disabled || api.fini()) return;
            const on = !choisis.has(k); on ? choisis.add(k) : choisis.delete(k);
            bt.setAttribute('aria-pressed', on); bt.classList.remove('dg-ko'); dessiner();
          });
          return bt;
        }));
        const valider = h('button', { class: 'btn', onclick: verifier }, 'Planter !');
        const fig = (k, t) => `<figure>${art.potager(n, k)}<figcaption>${t}</figcaption></figure>`;
        function verifier() {
          if (api.fini() || valider.disabled) return;
          if (!choisis.size) { api.info.textContent = 'Allume au moins un nombre de rangées.'; return; }
          const trop = tri().filter(k => n % k), manque = bons.filter(k => !choisis.has(k));
          const liste = `Les diviseurs de ${n} : ${MJ.Arith.diviseurs(n).join(' ; ')}.`;
          const fin = () => {
            valider.disabled = true; valider.remove();
            [...touches.children].forEach((b, i) => { b.disabled = true; b.classList.remove('dg-ko'); b.classList.toggle('dg-ok', bons.includes(i + 1)); });
            plante.innerHTML = art.haricot(n, bons.map(k => [k, n / k]), true);
            potagers.innerHTML = bons.map(k => fig(k, `${n} = ${k} × ${n / k}`)).join('');
            api.continuer();
          };
          if (!trop.length && !manque.length) { api.bon(liste); return fin(); }
          const msg = trop.length ? `${MJ.Mult.egalite(n, trop[0])} : il reste ${n % trop[0]} haricot${n % trop[0] > 1 ? 's' : ''}, la rangée n’est pas complète.` : `Il manque ${manque.length} nombre${manque.length > 1 ? 's' : ''} de rangées.`;
          if (++essais > 1) { api.faux(`${msg} ${liste}`); return fin(); }
          trop.forEach(k => touches.children[k - 1].classList.add('dg-ko'));
          potagers.innerHTML = trop.map(k => fig(k, `${k} rangées : reste ${n % k}`)).join('');
          api.essai(msg);
        }
        dessiner();
        api.stage.dataset.rep = bons.join(',');
        api.stage.replaceChildren(
          h('div', { class: 'dg-ordre', html: `<strong>${n} haricots</strong> : combien de rangées complètes ?` }),
          h('div', { class: 'dg-jardin' }, plante, h('div', { class: 'dg-commandes' },
            h('div', { class: 'dg-ligne' }, h('img', { src: art.img.emeraude, alt: '', class: 'dg-large' })), touches,
            h('p', { class: 'dg-aide' }, `Après ${K}, on retrouverait les mêmes paires à l’envers.`), valider)), potagers);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dg-haricots'] = mount;
})(window.MJ);
