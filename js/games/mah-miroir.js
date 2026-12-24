/* Mini-jeu « Le miroir des contraires » (4e · probabilités, parties I et II : événement contraire).
   Quatre fantômes se regardent dans un miroir qui montre toujours le contraire. On glisse l'étiquette de l'événement contraire
   (ou de sa probabilité) dans chaque miroir ; une étiquette est en trop. Jeu de réflexion : 6 salles, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;

  /* Événements sur un dé : [texte, texte du contraire, issues qui le réalisent] */
  const DE = [
    ['au moins 5', '4 ou moins', '56'], ['au moins 4', '3 ou moins', '456'], ['au moins 2', 'un 1', '23456'], ['plus de 2', '1 ou 2', '3456'], ['au plus 5', 'un 6', '12345'],
    ['un nombre pair', 'un nombre impair', '246'], ['un multiple de 3', '1, 2, 4 ou 5', '36'], ['un 3', 'tout sauf 3', '3'], ['moins de 6', 'un 6', '12345'], ['plus de 1', 'un 1', '23456'], ['un multiple de 5', 'tout sauf 5', '5']
  ];
  /* Autres expériences ; la clé est le contraire lui-même */
  const VIE = [
    ['tirer une voyelle', 'tirer une consonne'], ['tirer une carte rouge', 'tirer une carte noire'], ['obtenir pile avec une pièce', 'obtenir face'], ['gagner un bonbon', 'ne rien gagner'], ['il pleut demain', 'il ne pleut pas demain'],
    ['le bus est à l’heure', 'le bus n’est pas à l’heure'], ['un événement certain', 'un événement impossible'], ['la porte s’ouvre', 'la porte reste fermée']
  ];
  const NUM = [[1, 10], [3, 10], [2, 5], [1, 4], [9, 20], [7, 20], [3, 20], [1, 5], [1, 20], [2, 25]];

  /* { titre, L: [{ a, r }], intrus } : a, l'événement ; r, l'étiquette de son contraire */
  function salle(type) {
    if (type === 'de') {
      const L = [], vus = new Set();
      for (const [a, r, s] of shuffle(DE)) if (L.length < 5 && !vus.has(s) && !L.some(x => x.r === r)) { vus.add(s); L.push({ a: `Obtenir ${a}`, r }); }
      return { titre: 'On lance un dé à 6 faces.', L: L.slice(0, 4), intrus: L[4].r };
    }
    if (type === 'vie') { const L = shuffle(VIE).slice(0, 5).map(([a, r]) => ({ a: a[0].toUpperCase() + a.slice(1), r })); return { titre: 'Trouve l’événement contraire.', L: L.slice(0, 4), intrus: L[4].r }; }
    const { nb } = MJ.Proba, { contraire } = MJ.Proba, f = pick(['dc', 'pc', 'fr']);
    const e = ([k, n]) => (f === 'fr' ? frac(k, n) : f === 'pc' ? `${nb(100 * k / n)} %` : nb(k / n));
    const T = shuffle(NUM).slice(0, 5).map(([k, n]) => (rand(0, 1) ? [k, n] : [n - k, n])), L = T.map(([k, n]) => ({ a: `P(A) = ${e([k, n])}`, r: e([n - k, n]) }));
    return { titre: `Trouve la probabilité de ${contraire('A')}.`, L: L.slice(0, 4), intrus: L[4].r };
  }

  function mount(root, { art, scoreId, backHref }) {
    let file = [];
    const HOTES = ['drapo', 'citrouillon', 'porcelaine', 'farceur'];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'mah-stage', titre: 'Le miroir des contraires', bouton: '🪞 Se regarder', unite: ['salle réussie', 'salles réussies'], titreFin: 'Tous les reflets sont en place\u00a0!',
      consigne: 'Glisse chaque contraire dans le bon miroir. Une étiquette est en trop.',
      regles: ['Ces miroirs hantés montrent toujours le <strong>contraire</strong>. Glisse dans chaque miroir l’événement contraire de celui du fantôme.', 'Tu peux aussi toucher une étiquette, puis un miroir. Il reste toujours une étiquette en trop.'],
      tour(api) {
        if (!file.length) file = ['num', ...shuffle(['de', 'num', 'vie', 'de']), 'de'];
        const S = salle(file.pop()), pose = Array(4).fill(null); let essais = 0, fait = false, choisie = null;
        const tas = h('div', { class: 'mah-tas' });
        const miroirs = S.L.map((x, i) => h('button', { type: 'button', class: 'mah-miroir', 'aria-label': `Miroir de : ${x.a.replace(/<[^>]*>/g, ' ')}`, onclick: () => {
          if (fait || api.fini()) return;
          if (choisie) return poser(choisie, i);
          if (pose[i]) { const e = pose[i]; pose[i] = null; tas.append(e); miroirs[i].classList.remove('mah-ko'); maj(); sound('flip'); }
        } }));
        const etiq = shuffle([...S.L.map(x => x.r), S.intrus]).map(r => {
          const e = h('span', { class: 'etiquette mah-etiq', tabindex: 0, role: 'button', html: r }); e._r = r;
          MJ.U.glisser(e, { cibles: () => miroirs, poser: c => poser(e, miroirs.indexOf(c)), toucher: () => {
            if (fait) return;
            if (pose.includes(e)) return miroirs[pose.indexOf(e)].click();
            choisir(choisie === e ? null : e);
          } });
          e.addEventListener('click', ev => ev.stopPropagation());
          return e;
        });
        tas.append(...etiq);
        const choisir = e => { choisie = e; etiq.forEach(x => x.classList.toggle('mah-choisie', x === e)); };
        const poser = (e, i) => {
          if (fait || api.fini()) return;
          const avant = pose.indexOf(e); if (avant >= 0) pose[avant] = null;
          if (pose[i] && pose[i] !== e) tas.append(pose[i]);
          pose[i] = e; choisir(null); miroirs[i].classList.remove('mah-ko'); sound('pop'); maj();
        };
        const maj = () => { miroirs.forEach((m, i) => { m.replaceChildren(pose[i] || h('span', { class: 'mah-vide' }, '?')); }); valider.disabled = pose.some(x => !x); };
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const faux = pose.map((e, i) => e._r !== S.L[i].r);
          miroirs.forEach((m, i) => { m.classList.toggle('mah-ko', faux[i]); m.classList.toggle('mah-ok', !faux[i]); });
          if (faux.some(Boolean) && !essais++) { api.essai('Les miroirs rouges ne montrent pas le contraire. Un événement et son contraire se partagent toutes les issues.'); return; }
          fait = true; valider.remove();
          const rate = faux.some(Boolean);
          if (rate) S.L.forEach((x, i) => { pose[i] = etiq.find(e => e._r === x.r); });
          miroirs.forEach((m, i) => { m.replaceChildren(pose[i]); m.classList.remove('mah-ko'); m.classList.add('mah-ok'); });
          (rate ? api.faux : api.bon)(S.L[0].a.startsWith('P(') ? 'La somme des deux probabilités est toujours égale à 1.' : 'Quand l’un ne se réalise pas, l’autre se réalise.');
          api.continuer();
        } }, 'Valider les reflets');
        maj();
        api.stage.replaceChildren(h('p', { class: 'mah-question', html: S.titre }),
          h('div', { class: 'mah-reflets' }, S.L.map((x, i) => h('div', { class: 'mah-paire' }, h('div', { class: 'mah-hote' }, h('img', { src: art.img[HOTES[i]], alt: '' }), h('strong', { html: x.a })), miroirs[i]))),
          tas, MJ.Manoir.echo(api), valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mah-miroir'] = mount;
  Object.assign(mount, { salle, DE });   // pour les vérifications
})(window.MJ);
