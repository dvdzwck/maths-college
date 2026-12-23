/* Mini-jeu « La filature » (5e · chapitre 12) : Rafle le raton laveur ne passe que par les portes dont le numéro respecte la consigne
   (multiple de 7, diviseur de 36, nombre premier, divisible par 9…). Trois portes, une seule bonne. À chaque porte trouvée, l'inspecteur
   Minuit se rapproche ; au bout de 5, un bijou est récupéré. Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const BIJOUX = ['diamant', 'rubis', 'couronne', 'collier'], PAS = 5;

  function mount(root, { art, scoreId, backHref }) {
    let consigne = null, reste = 0, avance = 0, prises = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dt-stage', titre: 'La filature', bouton: '🐾 Suivre la piste', seuils: [8, 15], unite: ['porte trouvée', 'portes trouvées'],
      titreTemps: 'Fin de la filature !',
      regles: ['Rafle le raton laveur s’enfuit dans les ruelles. Il ne passe que par les portes dont le numéro respecte la <strong>consigne</strong>, et une seule des trois convient.',
        `Touche vite la bonne porte. Attention, la consigne change en route ! Toutes les ${PAS} portes, tu récupères un bijou volé.`],
      tour(api) {
        if (!api.stage.querySelector('.dt-ruelle')) { consigne = null; reste = 0; avance = 0; prises = 0; }
        if (!reste) { consigne = MJ.Enq.consignePorte(); reste = 3; }
        reste--;
        const nums = new Set(); let bon;
        do { bon = consigne.bon(); } while (!consigne.ok(bon));
        nums.add(bon);
        while (nums.size < 3) { const x = consigne.faux(); if (x > 0 && !consigne.ok(x)) nums.add(x); }
        const portes = h('div', { class: 'dt-portes' });
        const minuit = h('img', { src: art.img.minuit, alt: '', class: 'dt-minuit' }), raton = h('img', { src: art.img.raton, alt: '', class: 'dt-raton' });
        const place = () => { minuit.style.left = `${4 + avance * 11}%`; };
        place();
        const poche = () => BIJOUX.concat(BIJOUX, BIJOUX).slice(0, prises).map(b => h('img', { src: art.img[b], alt: 'bijou récupéré' }));
        const sac = h('div', { class: 'dt-sac' }, h('span', {}, 'Bijoux récupérés :'), ...(prises ? poche() : [h('span', {}, 'aucun')]));
        let fait = false;
        shuffle([...nums]).forEach(n => {
          const p = h('button', { class: 'dt-porte', type: 'button', 'aria-label': `Porte ${n}` }, h('b', {}, String(n)), h('i'));
          p.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            if (n === bon) {
              p.classList.add('dt-ouverte'); avance++;
              if (avance === PAS) { prises++; api.bon(`Rafle lâche un bijou ! ${consigne.why(n)}`); } else api.bon(consigne.why(n));
              place(); raton.classList.add('dt-file');
              if (avance === PAS) { avance = 0; sac.replaceChildren(h('span', {}, 'Bijoux récupérés :'), ...poche()); }
              api.suivant(900);
            } else {
              p.classList.add('dt-fermee');
              [...portes.children].find(q => q.textContent === String(bon)).classList.add('dt-ouverte');
              api.faux(`${consigne.why(n)} La bonne porte : ${bon}.`);
              api.suivant(2400);
            }
          });
          portes.append(p);
        });
        api.stage.replaceChildren(
          h('div', { class: 'dt-ordre' }, 'Rafle passe par : ', h('strong', {}, consigne.t)),
          portes, h('div', { class: 'dt-ruelle' }, minuit, raton), sac);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dt-filature'] = mount;
})(window.MJ);
