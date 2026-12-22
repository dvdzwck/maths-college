/* CE1 · chapitre 3 « L'addition en colonnes » : carnet de cours et applications directes.
   Reprend le cours « [cours]L'addition en colonnes.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, C, materiel, addition } = J, L = J.lireHtml;

  /* Tire des nombres dont l'addition a exactement les retenues demandées : [vers les centaines, vers les dizaines] */
  J.tirage = function (gen, [rc, rd]) {
    for (let i = 0; i < 5000; i++) {
      const n = gen(), s = n.reduce((a, b) => a + b, 0), r = J.retenues(n);
      if (s < 1000 && r[0] === rc && r[1] === rd) return n;
    }
    throw new Error('Aucun tirage possible');
  };
  const ret = n => { const s = String(n.reduce((a, b) => a + b, 0)).length; return J.retenues(n).slice(3 - s).map(x => x || ''); };
  J.additionFaite = n => { const s = n.reduce((a, b) => a + b, 0); return addition(n, { retenues: ret(n), resultat: String(s).split('') }); };
  /* « 7 + 5 = 12 : j'écris 2 et je retiens 1. » pour chaque colonne */
  J.raconter = n => {
    const somme = n.reduce((a, b) => a + b, 0), larg = String(somme).length, r = J.retenues(n);
    return [2, 1, 0].filter(k => k >= 3 - larg).map(k => {
      const p = 10 ** (2 - k), ch = n.filter(x => x >= p).map(x => Math.floor(x / p) % 10), l = [...(r[k] ? [r[k]] : []), ...ch], t = l.reduce((a, b) => a + b, 0);
      const f = [C, D, U][k];
      return f(l.length > 1 ? `${l.join(' + ')} = ${t}` : `${t}`) + (t > 9 ? ` : j’écris ${t % 10} et je retiens ${Math.floor(t / 10)}.` : '.');
    }).join(' ');
  };

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Bien aligner les chiffres', court: 'Aligner', blocs: [
      { t: 'ex', titre: 'Les pas de l’éléphant', html: `${L}<p>L’éléphant fait 134 pas le matin et 52 pas l’après-midi. Combien de pas en tout ?</p>${J.additionFaite([134, 52])}<p>134 + 52 = <strong>186</strong>. Il fait 186 pas en tout.</p>` },
      { t: 'meth', titre: 'Poser une addition', html: `${L}<ol><li>J’écris les ${U('unités sous les unités')}, les ${D('dizaines sous les dizaines')} et les ${C('centaines sous les centaines')}.</li><li>Je tire un trait et j’écris le signe +.</li><li>Je calcule colonne par colonne, <strong>en commençant par les unités</strong>.</li></ol>` },
      { t: 'att', titre: 'Mal aligné', html: `${L}${addition([134, 52], { colonnes: 3, chiffres: [['1', '3', '4'], ['5', '2', '']] })}<p>C’est faux : le 5, ce sont ${D('5 dizaines')}. Il faut l’écrire sous les dizaines.</p>` }] },
    { id: 'p2', num: 'II', titre: 'La retenue', court: 'La retenue', blocs: [
      { t: 'ex', titre: 'Le sac de bananes', html: `${L}<p>Zoé a 47 bananes et Malo 35. Combien en ont-ils ensemble ?</p>${J.additionFaite([47, 35])}<p>${U('7 + 5 = 12')} : j’écris ${U(2)} et je retiens <b class="jg-r">1</b>.</p><p>${D('1 + 4 + 3 = 8')} : j’écris ${D(8)}.</p><p>47 + 35 = <strong>82</strong>.</p>` },
      { t: 'meth', titre: 'La retenue', html: `${L}<p>Quand j’arrive à <strong>10 ou plus</strong>, j’échange : ${U('10 unités')} contre ${D('1 dizaine')}.</p><p>J’écris cette dizaine en haut de la colonne des dizaines : c’est la <b class="jg-r">retenue</b>. Je n’oublie pas de l’ajouter !</p>` },
      { t: 'ex', titre: 'Une retenue avec les dizaines', html: `${L}${J.additionFaite([182, 54])}<p>${D('8 + 5 = 13 dizaines')} : j’écris ${D(3)} et je retiens <b class="jg-r">1</b> dans la colonne des centaines.</p><p>182 + 54 = <strong>236</strong>.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Additionner trois nombres', court: 'Trois nombres', blocs: [
      { t: 'ex', titre: 'Les trois sacs', html: `${L}${J.additionFaite([76, 7, 568])}<p>${U('6 + 7 + 8 = 21')} : j’écris ${U(1)} et je retiens <b class="jg-r">2</b>.</p><p>${D('2 + 7 + 6 = 15')} : j’écris ${D(5)} et je retiens <b class="jg-r">1</b>.</p><p>${C('1 + 5 = 6')}. Le total est <strong>651</strong>.</p>` },
      { t: 'ret', titre: '', html: `${L}<p>J’aligne les trois nombres dans le même tableau. La retenue peut être <b class="jg-r">1</b> ou <b class="jg-r">2</b>.</p><p>Astuce : je cherche d’abord les amis de 10. Pour 6 + 7 + 4, je calcule 6 + 4 = 10, puis 10 + 7 = 17.</p>` }] }
  ];

  /* Une addition à terminer : cases du résultat de droite à gauche */
  const calc = (n, consigne, indice) => {
    const s = n.reduce((a, b) => a + b, 0), ch = String(s).split(''), l = ch.length;
    const avec = ret(n).some(Boolean);
    return { consigne, html: addition(n, { retenues: avec ? ret(n) : [], resultat: ch.map((_, i) => `{${l - 1 - i}}`) }), rep: ch.map(Number).reverse(), indice, pourquoi: J.raconter(n) };
  };
  const deux = () => [rand(11, 89), rand(11, 89)], grand = () => [rand(112, 480), rand(21, 399)], trois = () => [rand(12, 290), rand(11, 190), rand(3, 99)];
  const exos = {
    p1() {
      const a = J.tirage(() => [rand(21, 78), rand(11, 60)], [0, 0]), b = J.tirage(() => [rand(112, 680), rand(21, 78)], [0, 0]), c = J.tirage(() => [rand(3, 8), rand(210, 790)], [0, 0]), d = J.tirage(grand, [0, 0]);
      const col = (n, k) => { const ch = J.chiffres(n, 3)[k]; return { consigne: 'Bien aligner', html: `Dans ${n}, le chiffre ${ch} va dans la colonne des…`, choix: [C('centaines'), D('dizaines'), U('unités')], bon: k, indice: 'Le chiffre de droite, ce sont les unités.', pourquoi: `Dans ${n}, ${ch} est le chiffre des ${['centaines', 'dizaines', 'unités'][k]}.` }; };
      const [g, p] = [rand(1, 4) * 100 + rand(1, 9) * 10 + rand(1, 9), rand(2, 7) * 10 + rand(1, 9)];
      const pose = (x, l) => addition([g, p], { colonnes: 3, chiffres: [String(g).split(''), l] });
      const bien = J.chiffres(p, 3), mal = [...String(p).split(''), ''], l = shuffle([[pose(g, bien), 1], [pose(g, mal), 0]]);
      return [
        col(rand(2, 9) * 10 + rand(0, 1), 1),
        { consigne: 'Quelle addition est bien posée ?', html: `${g} + ${p}`, choix: l.map(x => x[0]), bon: l.findIndex(x => x[1]), indice: 'Les unités doivent être sous les unités.', pourquoi: `Dans ${p}, le ${p % 10} est le chiffre des unités : il va à droite, sous le ${g % 10}.` },
        calc(a, 'Calcule en commençant par les unités.', 'Commence par la colonne de droite.'),
        calc(b, 'Calcule.', 'Commence par la colonne de droite.'),
        calc(c, 'Attention, un nombre est tout petit.', 'Une colonne vide, c’est zéro.'),
        calc(d, 'Calcule.', 'Commence par la colonne de droite.')
      ];
    },
    p2() {
      const e = J.tirage(deux, [0, 1]), u1 = e[0] % 10, u2 = e[1] % 10;
      const oubli = J.tirage(() => [rand(23, 58), rand(14, 38)], [0, 1]), s = oubli[0] + oubli[1], rep = shuffle([s, s - 10, s + 10]);
      const obl = 'N’oublie pas d’ajouter la retenue écrite en haut.';
      return [
        { consigne: `Tu calcules la colonne des unités.`, html: `${U(`${u1} + ${u2} = ${u1 + u2}`)}<br>J’écris {0} et je retiens {1}.`, rep: [u1 + u2 - 10, 1], indice: `${u1 + u2}, c’est ${D('1 dizaine')} et ${u1 + u2 - 10}.`, pourquoi: `${u1 + u2} unités = ${D('1 dizaine')} et ${U(u1 + u2 - 10)}.` },
        calc(e, 'Calcule avec la retenue.', obl),
        calc(J.tirage(() => [rand(112, 480), rand(21, 399)], [0, 1]), 'Calcule avec la retenue.', obl),
        { consigne: 'Le singe a oublié la retenue !', fig: addition(oubli, { resultat: String(s - 10).split('') }), html: 'Le bon résultat est…', choix: rep.map(String), bon: rep.indexOf(s), indice: `${oubli[0] % 10} + ${oubli[1] % 10} = ${oubli[0] % 10 + oubli[1] % 10} : il faut retenir 1 dizaine.`, pourquoi: J.raconter(oubli) },
        calc(J.tirage(grand, [1, 0]), 'La retenue est dans les centaines.', obl),
        calc(J.tirage(grand, [1, 1]), 'Deux retenues !', obl)
      ];
    },
    p3() {
      const a = rand(6, 8), b = 10 - a, c = pick([5, 6, 7, 9]), v = shuffle([a, b]);
      const obl = 'Ajoute les trois chiffres de la colonne, et la retenue.';
      return [
        { consigne: 'Cherche d’abord les amis de 10.', html: `${v[0]} + ${c} + ${v[1]} = {0}`, rep: [10 + c], indice: `${v[0]} + ${v[1]} = 10.`, pourquoi: `${v[0]} + ${v[1]} = 10, puis 10 + ${c} = ${10 + c}.` },
        calc(J.tirage(() => [rand(11, 40), rand(11, 40), rand(11, 30)], [0, 0]), 'Calcule.', obl),
        calc(J.tirage(() => [rand(11, 50), rand(11, 40), rand(4, 30)], [0, 1]), 'Calcule.', obl),
        calc(J.tirage(trois, [0, 1]), 'Calcule.', obl),
        calc(J.tirage(trois, [0, 2]), 'Attention, la retenue est 2.', obl),
        calc(J.tirage(trois, [1, 1]), 'Calcule.', obl)
      ];
    }
  };
  J.CONTENU('ce1/ch03', { carnet, exos });
})(window.MJ);
