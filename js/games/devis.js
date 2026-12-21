/* Mini-jeu « Les commandes de l’atelier » (3e · fonctions, partie IV : fonctions et situations concrètes).
   Des clients passent commande à l’atelier : location du robot-livreur, impression de pièces, minutes de soudure…
   Chaque tarif est une fonction p(x) = fixe + prix × x. Selon la commande, on calcule un prix (une image),
   on retrouve une quantité (un antécédent), on choisit la bonne formule, ou on lit un tableau de mesures.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const SERVICES = [
    { nom: 'Location du robot-livreur', fixe: 'de mise en route', par: 'par kilomètre', u: 'km' },
    { nom: 'Impression de pièces en 3D', fixe: 'de réglage', par: 'par pièce', u: 'pièces' },
    { nom: 'Atelier de soudure', fixe: 'de déplacement', par: 'par heure', u: 'h' },
    { nom: 'Taxi volant de l’inventeur', fixe: 'de prise en charge', par: 'par kilomètre', u: 'km' }
  ];
  const CLIENTS = ['de Mme Écrou', 'de M. Boulon', 'de la famille Rouage', 'du club de robotique', 'de Mlle Piston'];   // « Commande de… »
  /* Mesures d'une fusée à eau : hauteur (m) en fonction du temps (s), une hauteur revient deux fois */
  const FUSEES = [[0, 15, 24, 27, 24, 15, 0], [0, 12, 20, 24, 20, 12, 0], [0, 10, 16, 18, 16, 10, 0]];

  function mount(root, { art, scoreId, backHref }) {
    const { nb, v, X, fde, tableau } = MJ.Fn;
    let n = 0;
    return MJ.Atelier.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'in-devis', titre: 'Les commandes de l’atelier', bouton: '📋 Ouvrir le carnet de commandes',
      consigne: 'Lis la commande et réponds au client.', unite: ['commande traitée', 'commandes traitées'],
      regles: [`Chaque tarif est une fonction : pour ${X} unités, le prix est ${fde('p')} = fixe + prix par unité × ${X}.`,
        'Le client donne la quantité ? On calcule une <strong>image</strong>. Il donne son budget ? On cherche un <strong>antécédent</strong>.'],
      tour(api) {
        n++;
        const S = pick(SERVICES), a = pick([2, 3, 4, 5, 10]), k = pick([2, 3, 4, 5]), client = pick(CLIENTS);
        const p = x => a + k * x;
        const type = n === 1 ? 'prix' : pick(['prix', 'quantite', 'quantite', 'formule', 'fusee']);
        const bon = h('div', { class: 'in-bon-commande' });
        const fin = (ok, msg) => { if (api.fini()) return; if (ok) { api.bon(msg); api.plus(1800, () => this.tour(api)); } else { api.faux(msg); api.plus(3400, () => this.tour(api)); } };
        let zone;
        const tarif = `<p class="in-tarif">${S.nom} : <b>${a} €</b> ${S.fixe} + <b>${k} €</b> ${S.par}</p>`;
        const formule = `<p>${fde('p')} = ${a} + ${k}${X} &nbsp;<small>(${X} : nombre de ${S.u})</small></p>`;
        if (type === 'prix') {
          const x = rand(2, 10), y = p(x);
          bon.innerHTML = `<small>Commande ${client}</small>${tarif}${formule}<strong>Combien coûtent ${x} ${S.u} ?</strong>`;
          const faux = [(a + k) * x, a * x + k, k * x, a + k + x, y + k].filter(z => z !== y);
          zone = MJ.Atelier.choix([{ html: `${y} €`, bon: true }, ...shuffle([...new Set(faux)]).slice(0, 3).map(z => ({ html: `${z} €`, bon: false }))],
            ok => fin(ok, `On calcule l’image de ${x} : ${fde('p', x)} = ${a} + ${k} × ${x} = ${y} €.`));
        } else if (type === 'quantite') {
          const x = rand(2, 10), y = p(x);
          bon.innerHTML = `<small>Commande ${client}</small>${tarif}${formule}<strong>Budget : ${y} €. Combien de ${S.u} ?</strong>`;
          const faux = [p(y), Math.round(y / k), y - a, x + 1, x - 1].filter(z => z !== x && z > 0);
          zone = MJ.Atelier.choix([{ html: `${x} ${S.u}`, bon: true }, ...shuffle([...new Set(faux)]).slice(0, 3).map(z => ({ html: `${z} ${S.u}`, bon: false }))],
            ok => fin(ok, `On cherche l’antécédent de ${y} : ${a} + ${k}${X} = ${y}, donc ${k}${X} = ${y - a} et ${X} = ${x}.`));
        } else if (type === 'formule') {
          bon.innerHTML = `<small>Tarif à afficher pour la commande ${client}</small>${tarif}<strong>Quelle formule donne le prix pour ${X} ${S.u} ?</strong>`;
          zone = MJ.Atelier.choix([
            { html: `${fde('p')} = ${a} + ${k}${X}`, bon: true },
            { html: `${fde('p')} = ${a}${X} + ${k}`, bon: false },
            { html: `${fde('p')} = ${a + k}${X}`, bon: false },
            { html: `${fde('p')} = ${a * k}${X}`, bon: false }
          ], ok => fin(ok, `${a} € une seule fois, plus ${k} € pour chacun des ${X} ${S.u} : ${fde('p')} = ${a} + ${k}${X}.`), 'in-formules');
        } else {
          const H = pick(FUSEES), t = [0, 1, 2, 3, 4, 5, 6];
          const tab = tableau(t, H, { nom: 'h', var: 't', tete1: `${v('t')} (s)`, tete2: `${fde('h', 't')} (m)` });
          if (Math.random() < .5) {
            const i = rand(1, 5);
            bon.innerHTML = `<small>Essai de la fusée à eau ${client}</small>${tab}<strong>Hauteur de la fusée au bout de ${i} s ?</strong>`;
            const faux = [H[i + 1], H[i - 1], i, H[3]].filter(z => z !== H[i]);
            zone = MJ.Atelier.choix([{ html: `${H[i]} m`, bon: true }, ...shuffle([...new Set(faux)]).slice(0, 3).map(z => ({ html: `${z} m`, bon: false }))],
              ok => fin(ok, `${fde('h', i)} = ${H[i]} : on lit sous ${i}.`));
          } else {
            const i = pick([1, 2]), y = H[i], ant = [i, 6 - i];
            bon.innerHTML = `<small>Essai de la fusée à eau ${client}</small>${tab}<strong>À quels moments la fusée est-elle à ${y} m ?</strong>`;
            zone = MJ.Atelier.choix([
              { html: `${ant[0]} s et ${ant[1]} s`, bon: true },
              { html: `${ant[0]} s seulement`, bon: false },
              { html: `${y} s`, bon: false },
              { html: `${ant[1]} s seulement`, bon: false }
            ], ok => fin(ok, `${y} a deux antécédents dans le tableau : ${ant[0]} (en montant) et ${ant[1]} (en redescendant).`), 'in-formules');
          }
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'in-comptoir' }, h('img', { class: 'in-caisse', src: art.img.caisse, alt: '' }), bon, h('img', { class: 'in-robot-mini', src: art.img.robot, alt: '' })), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.devis = mount;
})(window.MJ);
