/* Mini-jeu « La fronde de l'hypoténuse » (4e · Pythagore, partie I).
   Un triangle rectangle apparaît : on touche vite son hypoténuse, repérée par le codage, le texte, les longueurs ou l'égalité.
   Jeu de réflexes : 60 s, 3 vies. Contient aussi MJ.Grece.etape, les réponses d'une étape intermédiaire (communes aux jeux gr-*). */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 330;

  /* Étape intermédiaire : des réponses ({ html, bon, indice }) ; une erreur compte comme un essai raté, puis on recommence.
     ok(boutons) est appelé quand la bonne réponse est trouvée. */
  function etape(api, reponses, ok, classe = '') {
    let fait = false, rates = 0;
    const bts = reponses.map(r => h('button', { class: 'fo-rep', type: 'button', html: r.html, onclick: () => {
      const bt = bts[reponses.indexOf(r)];
      if (fait || api.fini() || bt.disabled) return;
      if (!r.bon) {
        bt.disabled = true; bt.classList.add('fo-mauvais');
        if (!rates++) api.essai(r.indice || ''); else { MJ.U.sound('bad'); api.info.innerHTML = r.indice || 'Essaie encore !'; }
        return;
      }
      fait = true; bt.classList.add('fo-bon'); bts.forEach(b => { b.disabled = true; });
      MJ.U.sound('pop'); ok();
    } }));
    return h('div', { class: 'fo-choix ' + classe }, bts);
  }
  MJ.Grece = { etape };

  function tirer(sorte) {
    const X = MJ.Pyth, N = X.nom(), k = X.cotes(N), t = X.tirer(X.SIMPLES), S = X.L2;
    const E = { sorte, N, k, o: { noms: N, a: 4, b: pick([2.4, 3, 4, 5]), droit: sorte === 'code' } };
    if (sorte === 'code') E.q = 'Touche l’hypoténuse !';
    else if (sorte === 'texte') E.q = `$${X.tr(N)}$ est rectangle en $${N[0]}$. Touche l’hypoténuse !`;
    else if (sorte === 'longueurs') { E.q = 'Ce triangle est rectangle. Touche l’hypoténuse !'; Object.assign(E.o, { a: t[0], b: t[1], mes: { [k.a]: `${t[0]} m`, [k.b]: `${t[1]} m`, [k.h]: `${t[2]} m` }, ang: pick([84, 96]) }); }
    else E.q = `${S(k.h)} = ${S(k.a)} + ${S(k.b)}. Touche l’hypoténuse !`;
    E.why = { code: `$[${k.h}]$ est en face de l’angle droit.`, texte: `L’angle droit est en $${N[0]}$ : l’hypoténuse est en face, c’est $[${k.h}]$.`, longueurs: `L’hypoténuse est le plus long côté : ${t[2]} m.`, egalite: `Dans l’égalité, ${S(k.h)} est tout seul : $[${k.h}]$ est l’hypoténuse.` }[sorte];
    return E;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, ecoute } = MJ.Ciel, X = MJ.Pyth;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'gr-stage', titre: 'La fronde de l’hypoténuse', bouton: '🪨 Lancer la première pierre', titreTemps: 'Fin de l’entraînement !', unite: ['cible touchée', 'cibles touchées'], seuils: [9, 16],
      consigne: 'Vise bien : l’hypoténuse est en face de l’angle droit.',
      regles: ['Le frondeur s’entraîne : touche l’<strong>hypoténuse</strong> de chaque triangle rectangle.', 'Repère l’angle droit : l’hypoténuse est <strong>en face</strong>. Parfois, seul le texte ou les longueurs te renseignent !'],
      tour(api) {
        if (!sac.length) sac = shuffle(['code', 'code', 'texte', 'texte', 'longueurs', 'egalite']);
        const E = tirer(sac.pop()), pose = X.pose(), zone = h('div', { class: 'gr-zone' });
        let fait = false;
        const petit = innerWidth < 620, dessin = o => { const t = X.trace(Object.assign({}, E.o, pose, { zone: petit ? [150, 0, 490, H] : [190, 0, 430, H], m: petit ? 62 : 50, fs: petit ? 36 : 26, clic: !fait }, o)); return { t, svg: s => `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Un triangle rectangle et ses trois côtés à toucher"><rect width="${W}" height="${H}" fill="#e3f3ff"/><path d="M0 ${H - 34} H${W} V${H} H0 Z" fill="#cdbb7f"/><image href="${art.img.frondeur}" x="${petit ? -14 : 14}" y="${H - 210}" width="170" height="188"/>${t.s}${s || ''}</svg>` }; };
        ecoute(zone, c => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = c === E.k.h, D = dessin({ couleurs: Object.assign({ [E.k.h]: '#2b8a3e' }, ok ? {} : { [c]: '#e03131' }), droit: true, ang: 90 }), p = D.t.milieux[c];
          zone.innerHTML = D.svg(`<g class="gr-pierre" style="--dx:${(150 - p[0]).toFixed(0)}px;--dy:${(H - 200 - p[1]).toFixed(0)}px"><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="13" fill="#8b93a5" stroke="#1f2f56" stroke-width="4"/></g>`);
          ok ? api.bon(T(E.why)) : api.faux(T(E.why));
          api.suivant(ok ? 1000 : 2800);
        });
        zone.innerHTML = dessin().svg();
        api.stage.replaceChildren(h('div', { class: 'gr-question', html: T(E.q) }), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gr-fronde'] = mount;
  MJ.GAMES['gr-fronde'].tirer = tirer;   // pour les vérifications
})(window.MJ);
