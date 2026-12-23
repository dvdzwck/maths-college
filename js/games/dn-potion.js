/* Mini-jeu « La potion de croissance » (3e · agrandissements, partie III).
   Un œuf grandit : toutes ses longueurs sont multipliées par k. On dose la peinture (une aire, × k²) et l'eau (un volume, × k³).
   Série de 6 œufs, sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  /* [k, pots de peinture au départ, seaux d'eau au départ] */
  const OEUFS = [[2, 1, 1], [2, 2, 1], [2, 1, 2], [2, 3, 1], [2, 5, 2], [3, 1, 1], [3, 2, 1], [3, 1, 2], [10, 1, 1]];
  const fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const pot = c => `<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M4 8 H26 L24 27 H6 Z" fill="${c}" stroke="#2c2416" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="15" cy="8" rx="11" ry="3.6" fill="#fff" opacity=".7" stroke="#2c2416" stroke-width="2"/></svg>`;
  const ROUGE = '#ff8787', BLEU = '#4dabf7';

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'rj-stage', titre: 'La potion de croissance', bouton: '🥚 Préparer la potion', titreFin: 'Les géants vont éclore !', unite: ['œuf bien dosé', 'œufs bien dosés'],
      consigne: 'Choisis les pots de peinture et les seaux d’eau du grand œuf.',
      regles: ['La potion multiplie toutes les <strong>longueurs</strong> de l’œuf. Il faut ensuite le peindre et le remplir d’eau.', 'La peinture couvre la coquille : c’est une <strong>aire</strong>. L’eau remplit l’œuf : c’est un <strong>volume</strong>.'],
      tour(api) {
        if (!liste.length) liste = shuffle(OEUFS);
        const [k, p0, e0] = liste.pop(), bons = { peinture: p0 * k * k, eau: e0 * k ** 3 }, choix = {}, k_ = MJ.Sol.K;
        let essais = 0, fini = false;
        const oeuf = (t, cl) => `<svg class="${cl}" viewBox="0 0 100 124" aria-hidden="true" style="width:${t}px"><path d="M50 4 C78 4 96 48 96 74 A46 46 0 0 1 4 74 C4 48 22 4 50 4 Z" fill="#fff0c2" stroke="#2c2416" stroke-width="4"/><circle cx="34" cy="50" r="8" fill="${ROUGE}"/><circle cx="66" cy="72" r="10" fill="${ROUGE}"/><circle cx="38" cy="92" r="7" fill="${ROUGE}"/></svg>`;
        const icones = (n, c) => (n <= 27 ? `<span class="dn-pots">${pot(c).repeat(n)}</span>` : `<span class="dn-pots">${pot(c)}</span> × ${fmt(n)}`);
        const rangee = (id, nom, c, base) => {
          const props = [...new Set([bons[id], base * k, base * k * k, base * k ** 3, base * (k === 2 ? 6 : 2 * k)])].slice(0, 4).sort((a, b) => a - b);
          const bts = props.map(n => h('button', { class: 'fo-rep', type: 'button', 'data-n': n, onclick: () => { if (fini) return; choix[id] = n; bts.forEach(b => { b.classList.toggle('rj-choisi', +b.dataset.n === n); b.classList.remove('fo-mauvais'); }); } }, fmt(n)));
          return { bts, el: h('div', { class: 'dn-dose' }, h('span', { class: 'dn-dose-nom', html: `${pot(c)} ${nom}` }), h('div', { class: 'fo-choix rj-quatre' }, bts)) };
        };
        const P = rangee('peinture', 'Pots de peinture', ROUGE, p0), W = rangee('eau', 'Seaux d’eau', BLEU, e0);
        const resultat = h('div', { class: 'dn-dose-fin' });
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Verser');
        const pl = (n, m) => `${fmt(n)} ${m}${n > 1 ? 's' : ''}`;
        function valider() {
          if (fini || api.fini()) return;
          if (choix.peinture == null || choix.eau == null) { api.info.textContent = 'Choisis la peinture et l’eau avant de verser.'; return; }
          const okP = choix.peinture === bons.peinture, okE = choix.eau === bons.eau;
          [[P, choix.peinture, okP], [W, choix.eau, okE]].forEach(([r, n, ok]) => { if (!ok) r.bts.find(b => +b.dataset.n === n).classList.add('fo-mauvais'); });
          if (!(okP && okE) && !essais++) return api.essai([okP ? '' : `La peinture couvre une aire : on multiplie par ${k} × ${k}.`, okE ? '' : `L’eau remplit un volume : on multiplie par ${k} × ${k} × ${k}.`].join(' '));
          fini = true;
          [[P, bons.peinture], [W, bons.eau]].forEach(([r, n]) => r.bts.forEach(b => { b.disabled = true; if (+b.dataset.n === n) b.classList.add('fo-bon'); }));
          const why = `Peinture : ${p0} × ${k}² = ${fmt(bons.peinture)}. Eau : ${e0} × ${k}³ = ${fmt(bons.eau)}.`;
          okP && okE ? api.bon(why) : api.faux(why);
          resultat.innerHTML = `<p>${icones(bons.peinture, ROUGE)}</p><p>${icones(bons.eau, BLEU)}</p>`;
          btn.remove(); api.continuer();
        }
        const grand = k === 10 ? 170 : 56 * k;
        api.stage.replaceChildren(
          h('div', { class: 'rj-ligne dn-oeufs' },
            h('figure', { html: `${oeuf(56, 'dn-coquille')}<figcaption>${pl(p0, 'pot')} de peinture<br>${pl(e0, 'seau').replace('seaus', 'seaux')} d’eau</figcaption>` }),
            h('div', { class: 'dn-fois', html: `longueurs<br><strong>× ${k}</strong> →` }),
            h('figure', { html: `${oeuf(grand, 'dn-coquille')}<figcaption>${k_} = ${k}${k === 10 ? '<br>(dessin réduit)' : ''}</figcaption>` }),
            h('img', { class: 'rj-perso', src: art.img.bebe, alt: '' })),
          P.el, W.el, resultat, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dn-potion'] = mount;
})(window.MJ);
