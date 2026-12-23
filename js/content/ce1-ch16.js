/* CE1 · chapitre 16 « Les longueurs » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les longueurs.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { lg, lgMixte, unite, regle, objetLong, P } = J, L = J.lireHtml;
  /* Objet mesuré par une règle de n centimètres ; dec : position du début de l'objet sur la règle */
  const mesure = (type, l, n = 10, dec = 0) => `<svg class="cv-geo ab-mesure" viewBox="0 0 ${n * P + 60} 134" width="${n * P + 60}"><g transform="translate(30 64)">${regle(n)}</g><g transform="translate(${30 + dec * P} 52)">${objetLong[type](l * P)}</g>${[dec, dec + l].map(x => `<path d="M${30 + x * P} 8V64" stroke="#c62f2f" stroke-width="3" stroke-dasharray="7 5"/>`).join('')}</svg>`;
  const im = nom => `<img class="ab-im" src="${J.chevaliers(nom)}" alt="">`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Mesurer avec la règle', court: 'Mesurer', blocs: [
      { t: 'ex', titre: 'La clé du donjon', html: `${L}<p>Malo mesure une clé. Il place le <strong>0</strong> de sa règle au début de la clé.</p>${mesure('cle', 6)}<p>La clé finit en face du 6. Elle mesure <strong>${lg(6, 'cm')}</strong>.</p>` },
      { t: 'meth', titre: 'Mesurer un segment', html: `${L}<ol><li>Je place le <strong>0</strong> de la règle sur un bout.</li><li>Je pose la règle bien le long du segment.</li><li>Je lis le nombre en face de l’autre bout.</li></ol><p>Attention : je pars du 0, pas du bord de la règle, ni du 1.</p>` },
      { t: 'ret', titre: 'Encadrer une longueur', html: `${L}${mesure('crayon', 8.4)}<p>Le bout du crayon est après 8 et avant 9.</p><p>Le crayon mesure <strong>entre ${lg(8, 'cm')} et ${lg(9, 'cm')}</strong>. C’est un <strong>encadrement</strong>.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Mètre, centimètre et kilomètre', court: 'm, cm et km', blocs: [
      { t: 'ret', titre: 'Les unités de longueur', html: `${L}<ul><li>Le <strong>centimètre</strong> <span data-dire="">(cm)</span> sert pour les petits objets.</li><li>Le <strong>mètre</strong> <span data-dire="">(m)</span> sert pour les grandes choses : une salle, un arbre.</li><li>Le <strong>kilomètre</strong> <span data-dire="">(km)</span> sert pour les longs trajets.</li></ul><p class="nl-signe">${lg(1, 'm')} = ${lg(100, 'cm')}</p><p class="nl-signe">${lg(1, 'km')} = ${lg(1000, 'm')}</p>` },
      { t: 'ex', titre: 'La taille de Malo', html: `${L}<p>Malo mesure ${lgMixte(128)}. Cela fait 100 + 28 = <strong>${lg(128, 'cm')}</strong>.</p><p>Le cheval mesure ${lg(165, 'cm')}. C’est ${lg(100, 'cm')} et encore ${lg(65, 'cm')}, donc <strong>${lgMixte(165)}</strong>.</p>` },
      { t: 'att', titre: '', html: `${L}<p>Pour comparer deux longueurs, je les écris dans la <strong>même unité</strong>.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Choisir l’unité et estimer', court: 'Estimer', blocs: [
      { t: 'ret', titre: 'Des longueurs pour comparer', html: `${L}<ul><li>La largeur d’un doigt : environ <strong>${lg(1, 'cm')}</strong>.</li><li>Une trousse : environ <strong>${lg(20, 'cm')}</strong>.</li><li>Un grand pas : environ <strong>${lg(1, 'm')}</strong>.</li><li>Une porte : environ <strong>${lg(2, 'm')}</strong> de haut.</li><li>Quinze minutes de marche : environ <strong>${lg(1, 'km')}</strong>.</li></ul><p><strong>Estimer</strong>, c’est donner une longueur à peu près juste, sans mesurer.</p>` },
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>Filou dit : « Mon crayon mesure ${lg(15, 'm')} ! » A-t-il raison ?</p><p>Non. ${lg(15, 'm')}, c’est plus long qu’un bus. Son crayon mesure ${lg(15, 'cm')}.</p>` }] }
  ];

  const OBJETS = { crayon: 'Le crayon', epee: 'La petite épée', ruban: 'Le ruban', cle: 'La clé' };
  const exos = {
    p1() {
      const [a, b, c, d] = shuffle(Object.keys(OBJETS)), l1 = rand(4, 6), l2 = rand(7, 10), l3 = rand(4, 8), l4 = rand(3, 6), de = rand(1, 3), l5 = rand(5, 9);
      const lire = (o, l) => ({ consigne: 'Quelle est la longueur ?', fig: mesure(o, l), html: `${OBJETS[o]} mesure {0} ${unite('cm')}.`, gauche: true, rep: [l], indice: 'Lis le nombre en face de l’autre bout.', pourquoi: `Le bout est en face du ${l}.` });
      const entre = (o, l) => ({ consigne: 'Encadre la longueur.', fig: mesure(o, l + pick([.3, .4, .6, .7])), html: `Entre {0} ${unite('cm')} et {1} ${unite('cm')}.`, gauche: true, rep: [l, l + 1], indice: 'Cherche le nombre juste avant le bout, puis le nombre juste après.', pourquoi: `Le bout est après ${l} et avant ${l + 1}.` });
      return [
        lire(a, l1), lire(b, l2), entre(c, l3),
        { consigne: 'Filou a mal placé sa règle.', fig: mesure(d, l4, 10, de), html: `${OBJETS[d]} commence en face du ${de}. Compte les centimètres. Longueur : {0} ${unite('cm')}.`, gauche: true, rep: [l4], indice: `Compte de ${de} jusqu’à ${de + l4}.`, pourquoi: `${de + l4} − ${de} = ${l4}.` },
        entre(a, l5),
        { consigne: 'Où faut-il placer le début de l’objet ?', html: '', choix: ['en face du 0', 'en face du 1', 'au bord de la règle'], bon: 0, indice: 'Regarde bien les nombres de la règle.', pourquoi: 'On place toujours le début en face du 0.' }
      ];
    },
    p2() {
      const a = rand(2, 9), b = rand(2, 9), c = 100 + rand(11, 98), d = 200 + rand(1, 9), e = 100 + rand(12, 89), f = rand(2, 5);
      const compare = pick([[f * 100, 90, lg(f, 'm'), lg(90, 'cm')], [400, 400, lg(400, 'cm'), lg(4, 'm')], [130, 140, lgMixte(130), lg(140, 'cm')], [205, 250, lgMixte(205), lg(250, 'cm')]]);
      return [
        { consigne: 'Change d’unité.', html: `${lg(a, 'm')} = {0} ${unite('cm')}`, rep: [100 * a], indice: '1 mètre, c’est 100 centimètres.', pourquoi: `${a} mètres, c’est ${100 * a} centimètres.` },
        { consigne: 'Change d’unité.', html: `${lg(100 * b, 'cm')} = {0} ${unite('m')}`, rep: [b], indice: 'Combien y a-t-il de centaines ?', pourquoi: `${100 * b} centimètres, c’est ${b} mètres.` },
        { consigne: 'Écris tout en centimètres.', html: `${lgMixte(c)} = {0} ${unite('cm')}`, gauche: true, rep: [c], indice: '1 mètre, c’est 100 centimètres. Ajoute le reste.', pourquoi: `100 + ${c - 100} = ${c}.` },
        { consigne: 'Écris en mètres et en centimètres.', html: `${lg(e, 'cm')} = {0} ${unite('m')} et {1} ${unite('cm')}`, gauche: true, rep: [1, e - 100], indice: '100 centimètres, c’est 1 mètre.', pourquoi: `${e} centimètres, c’est 1 mètre et ${e - 100} centimètres.` },
        { consigne: 'Choisis le bon signe.', html: `${compare[2]} <span data-dire="et">…</span> ${compare[3]}`, choix: ['&lt;', '=', '&gt;'], bon: compare[0] < compare[1] ? 0 : compare[0] > compare[1] ? 2 : 1, indice: 'Écris les deux longueurs en centimètres.', pourquoi: compare[0] === compare[1] ? 'C’est la même longueur.' : `${compare[0]} centimètres et ${compare[1]} centimètres : la plus grande longueur, c’est ${Math.max(compare[0], compare[1])} centimètres.` },
        pick([{ consigne: 'Change d’unité.', html: `${lg(1, 'km')} = {0} ${unite('m')}`, rep: [1000], max: 4, indice: 'Un kilomètre, c’est mille mètres.', pourquoi: '1 kilomètre, c’est 1000 mètres.' }, { consigne: 'Écris tout en centimètres.', html: `${lgMixte(d)} = {0} ${unite('cm')}`, gauche: true, rep: [d], indice: '2 mètres, c’est 200 centimètres. Ajoute le reste.', pourquoi: `200 + ${d - 200} = ${d}.` }])
      ];
    },
    p3() {
      const U = ['cm', 'm', 'km'], NU = U.map(u => `<b data-dire="${J.nomUnite(u)}">${u}</b>`);
      const unit = ([t, n, u, i]) => ({ consigne: 'Quelle unité faut-il choisir ?', fig: i ? im(i) : '', html: `${t} mesure ${n} <span data-dire="">…</span>`, choix: NU, bon: U.indexOf(u), indice: 'Pense à ton doigt, à un grand pas, puis à une longue promenade.', pourquoi: `${t} mesure ${n} ${J.nomUnite(u)}${J.s(n)}.` });
      const est = ([t, i, bon, ...faux]) => { const l = shuffle([[bon, 1], ...faux.map(x => [x, 0])]); return { consigne: 'Quelle longueur est possible ?', fig: im(i), html: t, choix: l.map(x => lg(...x[0])), bon: l.findIndex(x => x[1]), indice: 'Une porte mesure environ 2 mètres.', pourquoi: `${t} : environ ${bon[0]} ${J.nomUnite(bon[1])}${J.s(bon[0])}.` }; };
      const u = shuffle([['La cuillère', 18, 'cm', 'cuillere'], ['La tour du château', 30, 'm', 'chateau'], ['Le livre', 25, 'cm', 'livre'], ['Le pont', 12, 'm', ''], ['Le crayon', 15, 'cm', 'crayon']]).slice(0, 2);
      const e = shuffle([['Une brosse à dents', 'brosse', [17, 'cm'], [2, 'cm'], [2, 'm']], ['Un lit', 'lit', [2, 'm'], [20, 'cm'], [20, 'm']], ['Une voiture', 'voiture', [4, 'm'], [40, 'cm'], [4, 'km']], ['Une fourmi', 'fourmi', [1, 'cm'], [1, 'm'], [50, 'cm']]]).slice(0, 2);
      const m = 50 * rand(4, 9), s = 50 * rand(2, 6), r = 10 * rand(2, 4);
      return [
        unit(u[0]), est(e[0]),
        { consigne: 'Le voyage du chevalier.', fig: im('cheval'), html: `Le chevalier va dans une autre ville. Son voyage fait ${pick([20, 30, 40])} <span data-dire="">…</span>`, choix: NU, bon: 2, indice: 'C’est un long trajet.', pourquoi: 'Pour un long trajet, on compte en kilomètres.' },
        est(e[1]),
        { consigne: 'Le chemin de ronde.', html: `Un garde marche ${lg(m, 'm')} le matin et ${lg(s, 'm')} le soir. En tout, il marche {0} ${unite('m')}.`, gauche: true, rep: [m + s], indice: 'Ajoute les deux distances.', pourquoi: `${m} + ${s} = ${m + s}.` },
        { consigne: 'La corde de Filou.', html: `Filou a une corde de ${lg(1, 'm')}. Il coupe un morceau de ${lg(r, 'cm')}. Il reste {0} ${unite('cm')}.`, gauche: true, rep: [100 - r], indice: '1 mètre, c’est 100 centimètres.', pourquoi: `100 − ${r} = ${100 - r}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch16', { carnet, exos });
})(window.MJ);
