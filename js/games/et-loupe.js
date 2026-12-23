/* Mini-jeu « La loupe de la libellule » (6e · demi-droite graduée, partie IV : zoomer pour intercaler).
   Pour placer 4,63 sur une demi-droite graduée en dixièmes, on choisit l'intervalle à agrandir (entre 4,6 et 4,7),
   la loupe le partage en 10, puis on place le point. Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { q, texte, systeme, en } = MJ.Grad;

  /* { haut : graduation de départ, i : bon intervalle, j : graduation dans la loupe } ; u = 1 : des unités aux dixièmes, 10 : des dixièmes aux centièmes… */
  const cas = u => {
    const debut = u === 1 ? q(pick([0, 10, 20])) : u === 10 ? q(rand(0, 12)) : q(rand(11, 89), 10);
    return { haut: systeme(debut, q(1, u), 10, 10), i: rand(0, 9), j: rand(1, 9) };
  };
  const GENS = [() => cas(1), () => cas(1), () => cas(10), () => cas(10), () => cas(10), () => cas(10), () => cas(100), () => cas(100)];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'et-stage', titre: 'La loupe de la libellule', bouton: '🔍 Zoomer !', unite: ['nombre bien placé', 'nombres bien placés'], titreFin: 'Rien n’échappe à la libellule !',
      regles: ['Le nombre tombe entre deux graduations. <strong>Touche l’intervalle à agrandir</strong> : la loupe le partage en 10.', 'Dans la loupe, <strong>touche ensuite la bonne graduation</strong>. Tu as deux essais en tout.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const { haut, i, j } = sac.pop()(), a = en(haut, i), b = en(haut, i + 1), bas = systeme(a, q(haut.pas.n, haut.pas.d * 10), 10, 10);
        const v = en(bas, j), why = `${texte(a)} &lt; ${texte(v)} &lt; ${texte(b)} : on partage l’intervalle en 10, un petit intervalle vaut ${texte(bas.pas)}.`;
        let etape = 1, essais = 0;
        const base = { ...haut, sansFeuilles: true };
        const z1 = MJ.Mare.zone(art, x => {
          if (etape !== 1 || api.fini()) return;
          const k = Math.floor(x);
          if (k < 0 || k > 9) return;
          if (k !== i && !essais++) { z1.montrer({ ...base, bandes: [[k, '#ff9aa0aa']] }); return api.essai(`Cet intervalle va de ${texte(en(haut, k))} à ${texte(en(haut, k + 1))}.`); }
          if (k !== i) return finir(false);
          etape = 2; sound('good'); ouvrir();
          api.info.innerHTML = `<strong>Oui, on zoome entre ${texte(a)} et ${texte(b)} !</strong> Où est ${texte(v)} dans la loupe ?`;
        }, 'et-viser');
        const z2 = MJ.Mare.zone(art, x => {
          if (etape !== 2 || api.fini()) return;
          const k = Math.max(0, Math.min(10, Math.round(x)));
          if (k !== j && !essais++) { z2.montrer({ ...bas, vises: [k] }); return api.essai(`Ici, c’est ${texte(en(bas, k))}. Dans la loupe, un intervalle vaut ${texte(bas.pas)}.`); }
          finir(k === j);
        }, 'et-viser');
        const lentille = h('div', { class: 'et-lentille' }, h('p', {}, `🔍 Entre ${texte(a)} et ${texte(b)}`), z2.el);
        function ouvrir() {
          z1.el.classList.remove('et-viser');
          z1.montrer({ ...base, labels: [0, 10], bandes: [[i, '#ffd75ecc']] });
          z2.montrer({ ...bas });
          api.stage.append(lentille);
        }
        function finir(ok) {
          if (etape === 1) ouvrir();
          etape = 3; z2.el.classList.remove('et-viser');
          z2.montrer({ ...bas, points: [{ i: j, img: 'libellule' }], vises: [j] });
          api.stage.append(h('p', { class: `et-lu ${ok ? 'et-juste' : 'et-rate'}` }, `${texte(a)} < ${texte(v)} < ${texte(b)}`));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.info.textContent = 'Quel intervalle faut-il agrandir ? Touche-le.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'et-ligne' }, h('img', { class: 'et-perso', src: art.img.libellule, alt: '' }), h('div', { class: 'et-panneau' }, h('small', {}, 'La libellule veut se poser en'), h('strong', { class: 'et-gros' }, texte(v)))), z1.el);
        z1.montrer(base);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['et-loupe'] = mount;
  MJ.GAMES['et-loupe'].GENS = GENS;   // pour les vérifications
})(window.MJ);
