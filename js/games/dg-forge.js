/* Mini-jeu « La forge des nombres » (6e · chapitre 3, partie III) : trois chiffres rougis au feu, à ranger sur la lame de l'épée
   pour forger le nombre commandé (divisible par 5, par 2 mais pas par 5, le plus grand divisible par 2…).
   Glisser un chiffre sur la lame, ou le toucher. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, glisser } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 3, 3, 3];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dg-stage', serie: 8, titre: 'La forge des nombres', bouton: '⚒️ Allumer la forge', titreFin: 'Toutes les épées sont forgées !', unite: ['épée réussie', 'épées réussies'],
      regles: ['Le forgeron grave un nombre de trois chiffres sur chaque épée. Range les <strong>trois chiffres</strong> sur la lame pour respecter la commande.',
        'Un conseil : occupe-toi d’abord du <strong>chiffre des unités</strong> !'],
      tour(api) {
        const { t, ok, d, ch, bons, valides, ext } = MJ.Mult.commande(NIV[num++ % 8]);
        const lame = [null, null, null]; let essais = 0;
        const braises = h('div', { class: 'dg-braises' }), cases = h('div', { class: 'dg-lame' });
        const places = ['centaines', 'dizaines', 'unités'].map((nom, i) => {
          const c = h('button', { class: 'dg-case', type: 'button', 'aria-label': `Chiffre des ${nom}`, onclick: () => { if (lame[i] != null && !btn.disabled) { lame[i] = null; montrer(); } } });
          return c;
        });
        cases.append(h('span', { class: 'dg-garde', 'aria-hidden': 'true' }), ...places, h('span', { class: 'dg-pointe', 'aria-hidden': 'true' }));
        const poser = (i, k) => { if (btn.disabled) return; const de = lame.indexOf(i); if (de >= 0) lame[de] = null; lame[k] = i; MJ.U.sound('pop'); montrer(); };
        function montrer() {
          places.forEach((c, k) => { c.textContent = lame[k] == null ? '' : ch[lame[k]]; c.classList.toggle('dg-plein', lame[k] != null); });
          braises.replaceChildren(...ch.map((x, i) => {
            if (lame.includes(i)) return h('span', { class: 'dg-braise dg-vide' });
            const b = h('div', { class: 'dg-braise', role: 'button', tabindex: 0, 'aria-label': `Chiffre ${x}` }, String(x));
            glisser(b, { cibles: () => places, poser: c => poser(i, places.indexOf(c)), toucher: () => { const k = lame.indexOf(null); if (k >= 0) poser(i, k); } });
            return b;
          }));
        }
        const btn = h('button', { class: 'btn', onclick: frapper }, '⚒️ Frapper !');
        function frapper() {
          if (api.fini() || btn.disabled) return;
          if (lame.includes(null)) { api.info.textContent = 'Range les trois chiffres sur la lame.'; return; }
          const n = lame.reduce((a, i) => a * 10 + ch[i], 0);
          if (n < 100) { api.info.textContent = 'Un nombre de trois chiffres ne commence pas par 0.'; return; }
          const pourquoi = x => { const f = d.find(k => (t.includes(`pas par ${k}`) ? x % k === 0 : x % k !== 0)); return MJ.Mult.critere(x, f || d[0]); };
          const fin = x => { btn.disabled = true; btn.remove(); lame.splice(0, 3, ...String(x).split('').map(c => ch.indexOf(Number(c)))); montrer(); cases.classList.add('dg-forgee'); api.continuer(); };
          if (bons.includes(n)) { api.bon(`${pourquoi(n)}${ext ? ` ${n} est bien le plus ${ext > 0 ? 'grand' : 'petit'} possible.` : ''}`); return fin(n); }
          const msg = ok(n) ? `${n} convient, mais on peut faire un nombre plus ${ext > 0 ? 'grand' : 'petit'}.` : pourquoi(n);
          if (++essais === 1) return api.essai(msg);
          api.faux(`${msg} ${ext ? `Les nombres possibles : ${valides.join(' ; ')}.` : bons.length > 1 ? `Réponses possibles : ${bons.join(' ; ')}.` : `La réponse : ${bons[0]}.`}`);
          fin(bons[0]);
        }
        montrer();
        api.stage.dataset.rep = bons.join(',');
        api.stage.replaceChildren(
          h('div', { class: 'dg-ordre', html: `Forge ${t}` }),
          h('div', { class: 'dg-ligne' }, h('img', { src: art.img.forgeron, alt: '', class: 'dg-perso' }), braises), cases, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dg-forge'] = mount;
})(window.MJ);
