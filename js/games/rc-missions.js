/* Mini-jeu « Les missions du chef de chantier » (3e · Thalès, réciproque et contraposée). Jeu de réflexion : 8 missions.
   Les situations du cours et du contrôle : étagère, toboggan, pupitre à pieds croisés, cerf-volant, pont, garde-corps.
   Étape 1 : quel outil et quelle conclusion ? Étape 2, si les droites sont parallèles : calculer une longueur avec Thalès. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, rap, fr, seg } = MJ.Th;
    const { mesures, figLeg, preuve, d1, d2 } = MJ.Rec;
    const N = (S, M, N2, B, C) => ({ S, M, N: N2, B, C });
    /* { type, n: noms, u: unité, txt, quoi: ce qui doit être parallèle, petit : nom du petit côté, fig: orientation } */
    const SCENES = [
      { type: 'emb', n: N('A', 'M', 'N', 'B', 'C'), u: 'dm', titre: 'L’étagère', txt: 'L’étagère [MN] est fixée entre les deux montants du meuble. Est-elle parallèle au sol (BC) ?', petit: 'l’étagère', fig: { rot: 0, sym: false, g1: -.5, g2: .6 } },
      { type: 'emb', n: N('S', 'M', 'N', 'A', 'B'), u: 'dm', titre: 'Le toboggan', txt: 'La barre de maintien [MN] relie l’échelle [SA] et la glissière [SB]. Est-elle parallèle au sol (AB) ?', petit: 'la barre', fig: { rot: 0, sym: false, g1: -.35, g2: 1.1 } },
      { type: 'pap', n: N('O', 'A', 'B', 'D', 'C'), u: 'dm', titre: 'Le pupitre', txt: 'Le plateau [AB] est posé sur deux pieds [AD] et [BC] qui se croisent en O. Est-il parallèle au sol (CD) ?', petit: 'le plateau', fig: { rot: 0, sym: false, g1: -.6, g2: .6 } },
      { type: 'emb', n: N('P', 'S', 'T', 'Q', 'R'), u: 'dm', titre: 'Le cerf-volant', txt: 'La baguette [ST] renforce la toile triangulaire PQR. Est-elle parallèle à [QR] ?', petit: 'la baguette', fig: { rot: 180, sym: false, g1: -.55, g2: .5 } },
      { type: 'pap', n: N('O', 'A', 'B', 'D', 'E'), u: 'm', titre: 'Le pont', txt: 'Deux câbles [AD] et [BE] se croisent en O. Les bords (AB) et (DE) du pont sont-ils parallèles ?', petit: 'un bord du pont', fig: { rot: 90, sym: false } },
      { type: 'emb', n: N('A', 'E', 'F', 'B', 'C'), u: 'm', titre: 'La charpente', txt: 'La poutre [EF] relie les deux chevrons [AB] et [AC] du toit. Est-elle parallèle au plancher (BC) ?', petit: 'la poutre', fig: { rot: 0, sym: false, g1: -.8, g2: .8 } }
    ];
    let sac = [];

    return MJ.Cht.jeu(root, {
      serie: 8,
      scoreId, backHref, classe: 'ct-mission', titre: 'Les missions du chef de chantier', bouton: '📋 Première mission',
      consigne: 'Compare les rapports, puis choisis la bonne conclusion.', unite: ['mission réussie', 'missions réussies'],
      regles: ['Le chef de chantier te confie ses contrôles : étagère, toboggan, pupitre, pont…',
        '<strong>D’abord</strong>, dis si les droites sont parallèles et avec quel outil. <strong>Ensuite</strong>, si elles le sont, calcule la longueur demandée avec le théorème de Thalès.'],
      tour(api) {
        if (!sac.length) sac = shuffle(SCENES);
        const E = sac.pop(), n = E.n, m = mesures({ type: E.type, egal: Math.random() < .65, u: E.u });
        const c = pick([2, 3, 4, 5]), grand = m.q * c, petit = m.p * c, s = (x, u) => `${fmt(x)} ${u || m.u}`;
        const feuille = MJ.Cht.zoneFig(figLeg(n, m, { fig: E.fig })), plan = h('div', { class: 'ct-ligne' }, feuille, h('img', { src: art.img.bulldozer, alt: '', class: 'ct-deco' }));
        const consigne = h('p', { class: 'ct-texte' }, E.txt), bas = h('div');
        const perdu = () => { api.faux(preuve(n, m)); api.plus(4200, () => this.tour(api)); };
        const etape2 = () => {
          api.info.innerHTML = `<strong>Oui, d’après la réciproque.</strong> Deuxième étape : la longueur.`;
          consigne.innerHTML = `${d1(n)} // ${d2(n)} et ${seg(n, 'BC')} = ${s(grand)}. Quelle est la longueur ${seg(n, 'MN')} (${E.petit}) ?`;
          const faux = [...new Set([grand - m.SB + m.SM, grand * m.q / m.p, grand / 2, petit + 1, petit + 2].map(x => Math.round(x * 100) / 100))].filter(x => x > 0 && x !== petit).slice(0, 3);
          const why = `${rap(seg(n, 'MN'), seg(n, 'BC'))} = ${rap(fmt(m.SM), fmt(m.SB))} = ${fr(m.p, m.q)}, donc ${seg(n, 'MN')} = ${fmt(grand)} × ${fr(m.p, m.q)} = ${s(petit)}.`;
          bas.replaceChildren(MJ.Cht.choix([{ html: s(petit), bon: true }, ...faux.map(x => ({ html: s(x), bon: false }))], ok => {
            if (api.fini()) return;
            if (ok) { plan.classList.add('ct-ok'); api.bon(why); api.plus(2200, () => this.tour(api)); }
            else { api.faux(why); api.plus(4200, () => this.tour(api)); }
          }));
        };
        bas.append(MJ.Cht.choix([
          { html: 'Oui, d’après la réciproque', bon: m.para },
          { html: 'Non, d’après la contraposée', bon: !m.para },
          { html: 'Oui, ça se voit sur la figure', bon: false }
        ], ok => {
          if (api.fini()) return;
          if (!ok) return perdu();
          if (m.para) return void setTimeout(() => { if (!api.fini() && bas.isConnected) etape2(); }, 700);
          api.bon(preuve(n, m)); api.plus(2600, () => this.tour(api));
        }));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'eg-cartel' }, h('strong', {}, E.titre)), consigne, plan, bas);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.rcmissions = mount;
})(window.MJ);
