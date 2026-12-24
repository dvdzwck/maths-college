/* Mini-jeu « L'action collective » (4e · statistiques, partie III : moyenne pondérée).
   Le calcul de la moyenne est découpé en quatre passes : choisir le calcul du total, l'effectuer, trouver par quoi diviser, puis tirer
   en donnant la moyenne. Une bonne réponse fait avancer le ballon d'un joueur à l'autre. Série de 6 actions ; une erreur est rattrapable. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { fr, somme } = MJ.Stat, { tab, saison, produits, whyMoyTab } = MJ.Foot;
  const POS = [[70, 150], [215, 66], [350, 158], [480, 74], [596, 112]], QUI = ['nora', 'farid', 'mai', 'ibou'];

  /* { S: saison, etapes: [{ q, choix: [{ html, bon, indice }] }] } */
  function epreuve(num = 0) {
    const total = num % 3 === 2 ? 20 : num % 3 === 1 ? 5 : 10;
    let S; do S = saison(total, num % 3 === 1 ? 3 : num % 3 === 2 || num > 2 ? 4 : 3, num % 2); while (S.S === total || S.S === somme(S.v) || S.e.join() === S.v.join());   // un mauvais calcul ne doit pas donner le bon total
    const { v, e, N, m } = S, k = v.length, T = S.S;
    const nombres = (bon, faux, indice) => { const vus = new Set([bon]), out = [{ html: fr(bon), bon: true }]; faux.forEach(([x, t]) => { if (x > 0 && !vus.has(x) && out.length < 4) { vus.add(x); out.push({ html: fr(x), indice: t || indice }); } }); return shuffle(out); };
    return { S, etapes: [
      { q: 'Quel calcul donne le nombre total de buts ?', choix: shuffle([{ html: produits(v, e), bon: true }, { html: v.join(' + '), indice: 'On oublie les effectifs : multiplie chaque nombre de buts par son nombre de matchs.' }, { html: e.join(' + '), indice: 'Ça, c’est le nombre de matchs, pas le nombre de buts.' }]) },
      { q: `${produits(v, e)} = ?`, choix: nombres(T, [[T + 2], [T - 2], [T + 5], [T + 1]], 'Fais d’abord les multiplications, puis additionne.') },
      { q: `On a ${T} buts en tout. Par combien faut-il diviser ?`, choix: nombres(N, [[k, `${k}, c’est le nombre de colonnes. Combien y a-t-il de matchs en tout ?`], [T, 'Ça, c’est le nombre de buts.'], [somme(v), 'Additionne les effectifs : le nombre de matchs.'], [N + 5]], 'Additionne les effectifs : combien de matchs en tout ?') },
      { q: `${T} ÷ ${N} = ? Donne la moyenne et tire !`, choix: nombres(m, [[T / k % .5 === 0 ? T / k : m + 1], [Math.round((m + .5) * 10) / 10], [Math.round((m - .3) * 10) / 10], [m * 10]], N === 20 ? 'Pour diviser par 20, divise par 2, puis par 10.' : N === 5 ? 'Combien de fois 5 ? Ou bien : double, puis divise par 10.' : 'Diviser par 10, c’est décaler les chiffres d’un rang.') }
    ] };
  }

  const terrain = art => `<svg viewBox="0 0 680 220" role="img" aria-label="Le ballon passe d’un joueur à l’autre jusqu’au but">${art.pelouse(0, 0, 680, 220, 9)}<path d="M340 0V220" stroke="#ffffffaa" stroke-width="4"/><circle cx="340" cy="110" r="52" fill="none" stroke="#ffffffaa" stroke-width="4"/><path d="${POS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')}" stroke="#fff" stroke-width="3.5" stroke-dasharray="9 8" fill="none"/>${art.but(578, 62, 96, 88)}${QUI.map((q, i) => `<image href="${art.img[q]}" x="${POS[i][0] - 24}" y="${POS[i][1] - 66}" width="38" height="83"/>`).join('')}<g class="fb-balle"><image href="${art.img.ballon}" x="-14" y="-14" width="28" height="28"/></g></svg>`;

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'fb-stage', titre: 'L’action collective', bouton: '⚽ Première passe !', unite: ['but marqué', 'buts marqués'], titreFin: 'Quelle équipe !',
      consigne: 'Chaque bonne réponse est une passe. À la quatrième, on tire !',
      regles: ['Pour marquer, il faut calculer une <strong>moyenne</strong> en quatre passes : le bon calcul, le total, le nombre de matchs, puis la division.', 'Un ballon perdu se récupère une fois par action. À la deuxième erreur, l’action s’arrête.'],
      tour(api) {
        const E = epreuve(num++), { v, e } = E.S; let pas = 0, pertes = 0, fini = false;
        const pre = h('div', { class: 'fb-terrain', html: terrain(art) }), balle = pre.querySelector('.fb-balle'), zone = h('div', { class: 'fb-etape' }), echo = MJ.Foot.echo(api);
        const place = i => { balle.style.transform = `translate(${POS[i][0] + (i < 4 ? 20 : 26)}px, ${POS[i][1] + (i < 4 ? 14 : 0)}px)`; };
        const arrete = ok => { fini = true; zone.querySelectorAll('button').forEach(b => { b.disabled = true; if (b._bon) b.classList.add('fo-bon'); }); if (ok) api.bon(`But ! ${whyMoyTab(v, e)}`); else api.faux(whyMoyTab(v, e)); api.continuer(); };
        function etape() {
          const Q = E.etapes[pas];
          zone.replaceChildren(h('p', { class: 'fb-q' }, h('b', {}, `Passe ${pas + 1}`), ' ', Q.q), h('div', { class: 'fo-choix' + (pas ? ' fb-quatre' : ' fb-longs') }, Q.choix.map(c => {
            const bt = h('button', { class: 'fo-rep', type: 'button', onclick: () => {
              if (fini || api.fini() || bt.disabled) return;
              if (c.bon) {
                zone.querySelectorAll('button').forEach(b => { b.disabled = true; }); bt.classList.add('fo-bon');
                pas++; place(pas);
                if (pas === 4) return arrete(true);
                sound('pop'); api.info.innerHTML = 'Belle passe ! Continue l’action.';
                return api.plus(550, etape);
              }
              bt.classList.add('fo-mauvais'); bt.disabled = true;
              if (pertes++) return arrete(false);
              api.essai(c.indice);
            } }, c.html);
            bt._bon = c.bon; return bt;
          })));
        }
        api.stage.replaceChildren(h('div', { class: 'fb-donnees', html: tab([['Buts dans le match', ...v], ['Nombre de matchs', ...e]]) }), pre, zone, echo);
        place(0); etape();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fb-passe'] = mount;
  MJ.GAMES['fb-passe'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
