/* Mini-jeu « Le dé géant » (5e · chapitre 14, partie III) : sur le patron d'un dé, trois faces sont numérotées. On place les trois autres nombres
   pour que la somme de deux faces opposées soit toujours 7, puis le dé se ferme. Série de 8 dés sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, glisser } = MJ.U;
  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bt-stage', serie: 8, titre: 'Le dé géant', bouton: '🎲 Assembler le dé', titreFin: 'Tous les dés sont montés !', unite: ['dé réussi', 'dés réussis'],
      regles: ['La ville commande des dés géants pour son parc. Sur un dé, la somme de deux <strong>faces opposées</strong> vaut toujours <strong>7</strong>.', 'Glisse les trois nombres qui manquent sur les bonnes faces du patron (ou touche un nombre, puis une face).'],
      tour(api) {
        api.info.textContent = '';
        const B = MJ.Bati, z = B.tireCube(true), bon = Array(6).fill(0);
        const paires = shuffle([[1, 6], [2, 5], [3, 4]]).map(shuffle);
        const vus = []; [0, 1, 2, 3, 4, 5].forEach(i => { if (!vus.includes(i)) { const j = B.opposee(z.N, i), p = paires.pop(); bon[i] = p[0]; bon[j] = p[1]; vus.push(i, j); } });
        const donnees = shuffle([0, 1, 2, 3, 4, 5]).filter((i, k, l) => l.indexOf(B.opposee(z.N, i)) > k);
        const pose = bon.map((n, i) => (donnees.includes(i) ? n : null));
        let choisi = null, faux = [], essais = 0, fini = false;
        const plan = h('div', { class: 'bt-plan' }), jetons = h('div', { class: 'bt-jetons' });
        const chiffre = i => `<text y="13" text-anchor="middle" font-size="36" class="bt-pt" fill="${donnees.includes(i) ? '#33261d' : '#1f5fae'}">${pose[i] == null ? '' : pose[i]}</text>`;
        const teinte = i => (faux.includes(i) ? '#f5a597' : donnees.includes(i) ? '#ffd9a0' : pose[i] == null ? '#fffaf0' : '#cfe6f8');
        function dessine() {
          plan.innerHTML = B.pliage(z.N, { px: 290, couleur: teinte, dessus: chiffre });
          plan.querySelectorAll('[data-face]').forEach(g => {
            const i = +g.dataset.face;
            if (donnees.includes(i)) return;
            g.classList.add('bt-case'); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', pose[i] == null ? 'Face vide' : `Face ${pose[i]}`);
            const agir = () => { if (fini) return; if (choisi != null) mettre(i, choisi); else if (pose[i] != null) { pose[i] = null; faux = []; dessine(); } };
            g.addEventListener('click', agir);
            g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); agir(); } });
          });
          jetons.replaceChildren(...donnees.map(i => 7 - bon[i]).sort().filter(n => !pose.includes(n)).map(n => {
            const j = h('span', { class: 'bt-jeton' + (choisi === n ? ' bt-pris' : ''), role: 'button', tabindex: 0 }, String(n));
            glisser(j, { cibles: () => [...plan.querySelectorAll('.bt-case')], poser: g => mettre(+g.dataset.face, n), toucher: () => { choisi = choisi === n ? null : n; dessine(); } });
            return j;
          }));
          if (!jetons.children.length) jetons.append(h('span', { class: 'bt-aide' }, 'Touche une face bleue pour reprendre son nombre.'));
        }
        function mettre(i, n) { if (fini) return; const k = pose.indexOf(n); if (k >= 0) pose[k] = null; pose[i] = n; choisi = null; faux = []; MJ.U.sound('pop'); dessine(); }
        const btn = h('button', { class: 'btn', onclick: valider }, 'Fermer le dé');
        function valider() {
          if (fini || api.fini()) return;
          if (pose.includes(null)) { api.info.textContent = 'Place les trois nombres avant de fermer le dé.'; return; }
          faux = pose.map((n, i) => (n === bon[i] ? -1 : i)).filter(i => i >= 0);
          if (faux.length && !essais) {
            essais++; dessine();
            const i = faux[0], j = B.opposee(z.N, i);
            return api.essai(`Une fois le dé fermé, ${pose[i]} serait en face de ${pose[j]} : ${pose[i]} + ${pose[j]} = ${pose[i] + pose[j]}.`);
          }
          fini = true;
          const rate = faux.length > 0;
          bon.forEach((n, i) => { pose[i] = n; }); faux = [];
          btn.remove(); jetons.remove();
          const sommes = '1 + 6 = 2 + 5 = 3 + 4 = 7.';
          rate ? api.faux(`Voici le bon dé : ${sommes} Dans une ligne, deux carrés séparés par un seul sont opposés.`) : api.bon(sommes);
          B.animer(plan, z.N, { px: 290, couleur: () => '#fff', dessus: chiffre }, 1300);
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'bt-ordre', html: 'Faces opposées : la somme vaut <strong>7</strong>.' }), h('div', { class: 'bt-ligne' }, plan, h('img', { src: art.img.rabot, alt: '', class: 'bt-petit' })), jetons, btn);
        dessine();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bt-de'] = mount;
})(window.MJ);
