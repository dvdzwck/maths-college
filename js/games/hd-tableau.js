/* Mini-jeu « Le tableau des départs » (6e · heures et durées, partie III : horaire de début, durée, horaire de fin).
   Trois voyages, une case vide par ligne : on glisse (ou on touche) les bonnes étiquettes. Deux étiquettes sont des intrus.
   Jeu de réflexion : 6 tableaux, deux essais chacun. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, glisser } = MJ.U;
  const { heure, duree, S } = MJ.Tps;
  const VERS = ['Moyen Âge', 'Renaissance', 'An 3000', 'An 2500', 'Belle Époque', 'Préhistoire', 'Année 1900', 'Demain'];
  const TXT = { dep: heure, dur: duree, arr: heure };

  /* Trois lignes { vers, dep, dur, arr, trou } et cinq étiquettes ; les valeurs cachées sont toutes différentes */
  function epreuve() {
    for (;;) {
      const vers = shuffle(VERS), trous = shuffle(['dep', 'dur', 'arr']);
      const L = trous.map((trou, i) => {
        const m = pick([10, 15, 20, 30, 40, 45, 50]), dep = rand(7, 19) * 60 + m, dur = pick([0, 60, 60, 120]) + pick([10, 15, 20, 30, 45]);
        return { vers: vers[i], dep, dur, arr: dep + dur, trou };
      });
      const bons = L.map(l => TXT[l.trou](l[l.trou])), A = L.find(l => l.trou === 'arr'), D = L.find(l => l.trou === 'dep'), M = L.find(l => l.trou === 'dur');
      const somme = A.dep % 60 + A.dur % 60;
      const faux = [somme > 60 ? `${Math.floor(A.dep / 60) + Math.floor(A.dur / 60)}${S}h${S}${somme}` : heure(A.arr + 60), pick([heure(D.arr + D.dur), duree(M.dur + 60)])];
      const etiq = [...bons, ...faux];
      if (new Set(etiq).size === 5) return { L, bons, etiq: shuffle(etiq) };
    }
  }
  const pourquoi = l => (l.trou === 'arr' ? `${heure(l.dep)} + ${duree(l.dur)} = ${heure(l.arr)}` : l.trou === 'dep' ? `${heure(l.arr)} − ${duree(l.dur)} = ${heure(l.dep)}` : `de ${heure(l.dep)} à ${heure(l.arr)} : ${duree(l.dur)}`);
  const AIDE = { arr: 'Arrivée = départ + durée. Une heure vaut 60 minutes !', dep: 'Départ = arrivée − durée : on recule dans le temps.', dur: 'Durée : compte du départ à l’arrivée, en passant par l’heure ronde.' };

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'hd-stage', titre: 'Le tableau des départs', bouton: '🎫 En voiture !', unite: ['tableau complet', 'tableaux complets'], titreFin: 'Tous les voyageurs sont partis !',
      consigne: 'Glisse chaque étiquette dans la bonne case, ou touche-la.',
      regles: ['Le tableau des départs est en panne : il manque un horaire de départ, une durée et un horaire d’arrivée. <strong>Glisse les bonnes étiquettes</strong> dans les cases vides.', 'Deux étiquettes sont des intrus. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(); let rates = 0, fini = false, active = null;
        const cases = E.L.map((l, i) => {
          const c = h('button', { class: 'hd-case', type: 'button', 'aria-label': `Case vide, ${l.vers}` }, '?');
          c.addEventListener('click', () => { if (fini) return; if (c._e) vider(c); cases.forEach(x => x.classList.remove('hd-active')); active = c; c.classList.add('hd-active'); });
          c._i = i; return c;
        });
        const vider = c => { if (c._e) c._e.classList.remove('hd-prise'); c._e = null; c.textContent = '?'; c.classList.remove('hd-mise', 'hd-ko'); };
        const mettre = (c, e) => {
          if (fini || !c) return;
          cases.forEach(x => { if (x._e === e) vider(x); });
          vider(c); c._e = e; c.textContent = e._t; c.classList.add('hd-mise'); c.classList.remove('hd-active'); e.classList.add('hd-prise'); active = null; sound('flip');
        };
        const etiq = E.etiq.map(t => {
          const e = h('span', { class: 'etiquette hd-ticket', tabindex: 0, role: 'button' }, t); e._t = t;
          glisser(e, { cibles: () => cases, poser: c => mettre(c, e), toucher: () => mettre(active || cases.find(c => !c._e) || null, e) });
          return e;
        });
        const cel = (l, i, k) => h('td', {}, l.trou === k ? cases[i] : TXT[k](l[k]));
        const table = h('table', { class: 'hd-depart' }, h('tr', {}, ['Vers', 'Départ', 'Durée', 'Arrivée'].map(t => h('th', {}, t))),
          E.L.map((l, i) => h('tr', {}, h('td', { class: 'hd-vers' }, l.vers), cel(l, i, 'dep'), cel(l, i, 'dur'), cel(l, i, 'arr'))));
        const banque = h('div', { class: 'q-etiquettes' }, etiq);
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (cases.some(c => !c._e)) { api.info.textContent = 'Remplis les trois cases avant de valider.'; return; }
          const rate = cases.filter((c, i) => c._e._t !== E.bons[i]);
          const why = `${E.L.map(pourquoi).join(' ; ')}.`;
          if (rate.length && !rates++) { rate.forEach(c => c.classList.add('hd-ko')); return api.essai(AIDE[E.L[rate[0]._i].trou]); }
          fini = true;
          cases.forEach((c, i) => { c.textContent = E.bons[i]; c.classList.remove('hd-ko'); c.classList.add('hd-ok'); });
          banque.remove(); ok.remove(); rate.length ? api.faux(why) : api.bon(why); api.continuer();
        } }, 'Valider');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'hd-gare' }, h('img', { class: 'hd-perso', src: art.img.tempo, alt: '' }), h('div', { class: 'hd-panneau' }, h('p', {}, h('img', { src: art.img.lunettes, alt: '' }), 'Départs dans le temps'), table)), banque, ok);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hd-tableau'] = mount;
  MJ.GAMES['hd-tableau'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
