/* CE1 · chapitre 12 « La soustraction en colonnes », par compensation : carnet de cours et applications directes.
   Reprend le cours « [cours]La soustraction en colonnes.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, C, soustraction, soustractionFaite, tirageMoins, raconterMoins, prets } = J, L = J.lireHtml;
  const un = '<b class="jg-r">1</b>', plus = '<b class="jg-r" data-dire="plus 1">+1</b>';

  const tour = (x, bas, n, sous) => { const y = 196 - n * 2.6; return `<rect x="${x}" y="${y - sous}" width="70" height="${n * 2.6}" fill="#c3cbd8" stroke="#2b2a33" stroke-width="3"/>${[0, 28, 56].map(k => `<rect x="${x + k}" y="${y - sous - 12}" width="14" height="13" fill="#c3cbd8" stroke="#2b2a33" stroke-width="3"/>`).join('')}<text x="${x + 35}" y="${y - sous + 34}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="24">${n + (sous ? 10 : 0)}</text>${sous ? `<rect x="${x}" y="${196 - sous}" width="70" height="${sous}" fill="#ffb98f" stroke="#2b2a33" stroke-width="3"/><text x="${x + 35}" y="${196 - sous / 2 + 7}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="18">+ 10</text>` : ''}`; };
  const ecart = (x, a, b, sous) => { const h = 196 - a * 2.6 - sous, k = 196 - b * 2.6 - sous; return `<path d="M${x} ${h} V${k} m-6 -8 l6 8 6 -8 M${x - 6} ${h + 8} l6 -8 6 8" stroke="#c62f2f" stroke-width="3.5" fill="none"/><text x="${x + 24}" y="${(h + k) / 2 + 8}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="22" fill="#c62f2f">${a - b}</text>`; };
  const tours = `<svg class="nl-fig" viewBox="0 0 560 206" width="560" aria-hidden="true"><path d="M0 197 H560" stroke="#2b2a33" stroke-width="4"/>${tour(10, 0, 42, 0)}${tour(100, 0, 27, 0)}${ecart(190, 42, 27, 0)}${tour(310, 0, 42, 40)}${tour(400, 0, 27, 40)}${ecart(490, 42, 27, 40)}</svg>`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Poser une soustraction sans retenue', court: 'Sans retenue', blocs: [
      { t: 'ex', titre: 'Les flèches du château', html: `${L}<p>Les archers ont 458 flèches. Ils en tirent 135. Combien en reste-t-il ?</p>${soustractionFaite(458, 135)}<p>${U('8 − 5 = 3')}. ${D('5 − 3 = 2')}. ${C('4 − 1 = 3')}.</p><p>458 − 135 = <strong>323</strong>. Il reste 323 flèches.</p>` },
      { t: 'meth', titre: 'Poser une soustraction', html: `${L}<ol><li>J’écris le <strong>plus grand nombre en haut</strong>.</li><li>J’aligne les ${U('unités')}, les ${D('dizaines')} et les ${C('centaines')}.</li><li>Je commence par les ${U('unités')}. Je fais toujours <strong>le chiffre du haut moins le chiffre du bas</strong>.</li></ol>` }] },
    { id: 'p2', num: 'II', titre: 'Poser une soustraction avec retenue', court: 'La retenue', blocs: [
      { t: 'ex', titre: 'L’écart ne change pas', html: `${L}<p>Deux tours mesurent 42 et 27 blocs. On ajoute 10 blocs sous chaque tour.</p>${tours}<p>42 − 27 = 15</p><p>52 − 37 = 15</p><p>Si j’ajoute <strong>la même chose</strong> aux deux nombres, le résultat ne change pas.</p>` },
      { t: 'ex', titre: 'Les pains du banquet', html: `${L}<p>Il y a 42 pains. Les chevaliers en mangent 27. Combien en reste-t-il ?</p>${soustractionFaite(42, 27)}<p>${U('2 − 7')}, c’est impossible !</p><p>J’ajoute ${U('10 unités')} en haut : ${U('12 − 7 = 5')}.</p><p>J’ajoute ${D('1 dizaine')} en bas : ${D('2 + 1 = 3')}, puis ${D('4 − 3 = 1')}.</p><p>42 − 27 = <strong>15</strong>.</p>` },
      { t: 'meth', titre: 'La retenue', html: `${L}<p>Quand le chiffre du haut est <strong>trop petit</strong> :</p><ol><li>J’écris un petit ${un} devant le chiffre du haut. Cela fait 10 de plus.</li><li>J’écris ${plus} à côté du chiffre du bas, dans la colonne <strong>juste à gauche</strong>.</li><li>Je calcule, sans oublier le ${plus}.</li></ol>` },
      { t: 'ex', titre: 'La retenue vient des dizaines', html: `${L}${soustractionFaite(638, 274)}<p>${U('8 − 4 = 4')}.</p><p>${D('3 − 7')}, c’est impossible. ${D('13 − 7 = 6')}.</p><p>${C('2 + 1 = 3')}, puis ${C('6 − 3 = 3')}.</p>` },
      { t: 'att', titre: 'Attention, piège !', html: `${L}<p>Pour 42 − 27, je ne calcule pas 7 − 2. Je fais toujours <strong>le haut moins le bas</strong>.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Vérifier avec une addition', court: 'Vérifier', blocs: [
      { t: 'ex', titre: 'Le compte est-il bon ?', html: `${L}<p>Malo a trouvé 452 − 138 = 314. Pour vérifier, il ajoute ce qu’il a retiré.</p><div class="cf-deux">${soustractionFaite(452, 138)}${J.additionFaite([314, 138])}</div><p>Il retrouve 452, le nombre du départ. <strong>Son calcul est juste.</strong></p>` },
      { t: 'ret', titre: '', html: `${L}<p>La soustraction est le contraire de l’addition.</p><p>Pour <strong>vérifier</strong>, j’ajoute le résultat et le nombre du bas. Je dois retrouver le <strong>nombre du haut</strong>.</p>` }] }
  ];

  const trois = () => [rand(210, 980), rand(105, 760)], deux = () => [rand(31, 95), rand(12, 78)], mixte = () => [rand(210, 980), rand(21, 98)];
  /* Une soustraction à terminer : cases du résultat de droite à gauche ; aider : montrer les retenues */
  const calc = ([a, b], consigne, indice, aider) => {
    const l = String(a - b).length;
    return { consigne, html: J.trous(soustraction(a, b, { prets: aider ? prets(a, b) : [], resultat: [0, 1, 2].map(k => (k >= 3 - l ? `{${2 - k}}` : '')) })), rep: String(a - b).split('').map(Number).reverse(), max: 1, indice, pourquoi: raconterMoins(a, b) };
  };
  const haut = 'Fais toujours le chiffre du haut moins le chiffre du bas.', oublie = 'N’oublie pas le petit 1 en haut et le +1 en bas.';
  const exos = {
    p1() {
      const a = tirageMoins(deux, [0, 0]), b = tirageMoins(trois, [0, 0]), c = tirageMoins(mixte, [0, 0]), d = tirageMoins(trois, [0, 0]), [g, p] = tirageMoins(mixte, [0, 0]);
      const vide = { prets: [] }, l = shuffle([[soustraction(g, p, vide), 1], [soustraction(g, p, { ...vide, bas: [...String(p), ''] }), 0]]), [x, y] = [rand(300, 480), rand(510, 890)], m = shuffle([y, x]);
      return [
        { consigne: 'Quel nombre écris-tu en haut ?', html: `Je pose la soustraction de ${x} et ${y}.`, gauche: true, choix: m.map(String), bon: m.indexOf(y), indice: 'On ne peut pas retirer plus que ce que l’on a.', pourquoi: `J’écris le plus grand nombre en haut : ${y}.` },
        { consigne: 'Quelle soustraction est bien posée ?', html: `${g} − ${p}`, choix: l.map(v => v[0]), bon: l.findIndex(v => v[1]), indice: 'Les unités doivent être sous les unités.', pourquoi: `Dans ${p}, le ${p % 10} est le chiffre des unités : il va à droite.` },
        calc(a, 'Calcule en commençant par les unités.', haut), calc(b, 'Calcule.', haut), calc(c, 'Calcule.', 'Une colonne vide, c’est zéro.'), calc(d, 'Calcule.', haut)
      ];
    },
    p2() {
      const [a, b] = tirageMoins(deux, [0, 1]), r = a - b, h = a % 10, q = b % 10, l = shuffle([h, q]), choix = [`${h} − ${q}`, `${q} − ${h}`], o = l[0] === h ? choix : choix.slice().reverse();
      return [
        { consigne: 'Ajoute 10 aux deux nombres.', html: `${a} − ${b} = ${r}<br>${a + 10} − {0} = ${r}`, rep: [b + 10], indice: 'Ajoute 10 au deuxième nombre aussi.', pourquoi: `${b} + 10 = ${b + 10}. L’écart ne change pas.` },
        { consigne: 'Par quoi commences-tu ?', fig: soustraction(a, b), html: '', choix: o, bon: o.indexOf(choix[0]), indice: 'Le haut moins le bas.', pourquoi: `Je fais ${h} − ${q}. C’est impossible, alors je fais ${h + 10} − ${q} = ${h + 10 - q}.` },
        calc([a, b], 'Calcule. Les retenues sont écrites.', oublie, true), calc(tirageMoins(trois, [0, 1]), 'Calcule avec la retenue.', oublie, true),
        calc(tirageMoins(trois, [1, 0]), 'La retenue est dans les dizaines.', oublie), calc(tirageMoins(trois, [1, 1]), 'Attention, deux retenues !', oublie)
      ];
    },
    p3() {
      const [a, b] = tirageMoins(trois, [0, 0]), r = a - b, [c, d] = tirageMoins(trois, [0, 1]), s = c - d, [e, f] = tirageMoins(trois, [1, 0]), v = pick([true, false]), t = e - f + (v ? 0 : 100);
      const l = shuffle([[`${s} + ${d}`, 1], [`${c} + ${d}`, 0], [`${c} + ${s}`, 0]]), [x, y] = tirageMoins(deux, [0, 1]);
      return [
        { consigne: 'Vérifie avec une addition.', html: `${a} − ${b} = ${r}<br>${r} + ${b} = {0}`, rep: [a], indice: 'Tu dois retrouver le nombre du départ.', pourquoi: `${r} + ${b} = ${a}. Le calcul est juste.` },
        { consigne: 'Quelle addition vérifie ce calcul ?', html: `${c} − ${d} = ${s}`, choix: l.map(z => z[0]), bon: l.findIndex(z => z[1]), indice: 'On ajoute le résultat et le nombre du bas.', pourquoi: `${s} + ${d} = ${c}.` },
        calc([x, y], 'Calcule, puis vérifie dans ta tête.', oublie),
        { consigne: 'Le calcul est-il juste ?', html: `${e} − ${f} = ${t}<br>On vérifie : ${t} + ${f} = ${t + f}`, gauche: true, choix: ['juste', 'faux'], bon: v ? 0 : 1, indice: `Compare ${t + f} et ${e}.`, pourquoi: v ? `On retrouve ${e} : c’est juste.` : `On devrait retrouver ${e} : c’est faux.` },
        calc(tirageMoins(trois, [0, 1]), 'Calcule, puis vérifie dans ta tête.', oublie),
        { consigne: 'Les boucliers du château.', html: `Il y a ${c} boucliers. On en prête ${d}. Il en reste {0}.`, gauche: true, rep: [s], indice: `Pose ${c} − ${d} sur ton ardoise.`, pourquoi: `${raconterMoins(c, d)} Il reste ${s} boucliers.` }
      ];
    }
  };
  J.CONTENU('ce1/ch12', { carnet, exos });
})(window.MJ);
