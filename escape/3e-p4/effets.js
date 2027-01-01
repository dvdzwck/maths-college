/* Le Cœur du géant : une animation et un bruitage par réussite. « pose-… » : la pièce retrouvée s’envole vers le géant, qui se complète sous les yeux de l’élève. */
(function (MJ) {
  const E = MJ.Escape, { im, serie, T, R } = E, V0 = 'transform-box:view-box;transform-origin:0 0', pos = (x, y, t = '') => `translate(${x}px,${y}px) ${t}`;
  const eclats = (k, x, y, n, { d = 0, r = 130, c = ['#ffc45a', '#fff', '#7ff0e0'], ms = 900 } = {}) => { const g = k.ajoute(serie(n, i => `<path d="M0-9L2-2 9 0 2 2 0 9-2 2-9 0-2-2Z" fill="${c[i % c.length]}" opacity="0" style="${V0}"/>`)); [...g.children].forEach((e, i) => { const a = (i / n * 360 + Math.random() * 40) * Math.PI / 180, l = r * (.5 + Math.random() * .6); k.anime(e, [{ transform: pos(x, y, 'scale(2)'), opacity: 1 }, { transform: pos(x + Math.cos(a) * l, y + Math.sin(a) * l + 24, 'scale(.6) rotate(90deg)'), opacity: 0 }], { duration: ms, delay: d + Math.random() * 120, easing: 'ease-out' }); }); };
  const vole = (k, svg, etapes, o) => { const e = k.ajoute(`<g opacity="0">${svg}</g>`).firstChild; k.anime(e, etapes.map(s => ({ opacity: 1, ...s })), { easing: 'ease-in-out', fill: 'forwards', ...o }); return e; };
  const lueur = (k, x, y, r, c = 'o', d = 0, ms = 1500) => vole(k, `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#h-${c})"/>`, [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.1)', offset: .5 }, { opacity: 0 }], { duration: ms, delay: d });
  const mot = (k, t, x, y, d = 700) => vole(k, T(x, y, t, 56, '#ffe2a0', 'stroke="#0b1620" stroke-width="10" paint-order="stroke"'), [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.15)', offset: .2 }, { transform: 'none', offset: .8 }, { opacity: 0 }], { duration: 1700, delay: d });
  const voile = (k, c, L, ms, d = 0) => { const e = k.ajoute(R(0, 0, 1600, 900, 0, c, 'opacity="0"')).firstChild; k.anime(e, L.map(([opacity, offset]) => ({ opacity, offset })), { duration: ms, delay: d, fill: 'forwards' }); };
  const simple = (vue, son, c, t, ms = 2400) => ({ vue, son, ms, jouer(k) { const x = vue[0] + vue[2] / 2, y = vue[1] + vue[3] / 2; lueur(k, x, y, 260, c, 200); eclats(k, x, y, 26, { d: 350, r: 190 }); mot(k, t, x, y - 110); } });
  const IMAGE = { oeil: 'oeil', main: 'maing', voix: 'voix', coeur: 'coeur' }, NOM = { oeil: 'Son œil s’allume !', main: 'Sa main est là !', voix: 'Il a retrouvé sa voix !', coeur: 'Son cœur bat !' };
  const pose = id => ({ plein: true, vue: [0, 0, 1600, 900], son: 'pose-' + id, ms: 4300, decor: () => E.quai(id), jouer(k) { centre();
    const { c: [x, y], p } = E.PIECE[id], t = id === 'oeil' ? 130 : 170;
    vole(k, im(IMAGE[id], x - t / 2, y - t / 2, t), [{ transform: `translate(${800 - x}px,${1000 - y}px) scale(3.4)` }, { transform: `translate(${800 - x}px,${560 - y}px) scale(3) rotate(-8deg)`, offset: .42 }, { transform: 'scale(1.3)', offset: .86 }, { transform: 'scale(1)' }], { duration: 1500, fill: 'none' });
    vole(k, im(...p), [{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: 1430 });
    lueur(k, x, y, 330, id === 'coeur' ? 'r' : 'o', 1400, 2400); eclats(k, x, y, 34, { d: 1450, r: 260, ms: 1200 }); mot(k, NOM[id], 800, 650, 1800);
    k.anime('.corps-geant', [{ transform: 'none' }, { transform: 'translateY(6px)' }, { transform: 'translateY(-3px)' }, { transform: 'none' }], { duration: 420, delay: 1450 });
  } });
  /* Sur téléphone, on ne voit que le milieu du décor : textes courts (30 signes par ligne) et vue recentrée */
  const centre = () => { const s = document.querySelector('.scene'); if (s) s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2; };
  const ligne = (k, t, d, ms) => vole(k, t.split('|').map((l, i, L) => T(800, 850 - (L.length - 1 - i) * 50, l, 40, '#fff', 'stroke="#0b1620" stroke-width="10" paint-order="stroke"')).join(''), [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .88 }, { opacity: 0 }], { duration: ms, delay: d });
  E.EFFETS = {
    /* Ouverture : l’objectif de la partie, en quatre images (musique : sons/geant/intro.mp3) */
    intro: { plein: true, vue: [0, 0, 1600, 900], ms: 20000, decor: () => E.quai(), jouer(k) { centre();
      E.musique('intro', 'geant/intro.mp3');
      vole(k, im('approche', 0, -75, 1600, 1050, 'preserveAspectRatio="xMidYMid slice"'), [{ transform: 'scale(1)' }, { transform: 'translate(-90px,-45px) scale(1.14)', offset: .9 }, { transform: 'translate(-95px,-48px) scale(1.15)', opacity: 0 }], { duration: 5600, easing: 'linear' });
      ligne(k, 'Cette nuit, une créature immense|nage vers Port-Brume.', 500, 4400); ligne(k, 'Seul le géant de fer|pourrait l’arrêter.|Mais il dort depuis cent ans…', 5300, 4500);
      ligne(k, 'Il lui manque un œil, une main,|une voix et un cœur.', 10000, 5200);
      ['oeil', 'main', 'voix', 'coeur'].forEach((id, i) => { const { c: [x, y] } = E.PIECE[id], X = 515 + i * 190, d = 10300 + i * 1200; lueur(k, x, y, 170, id === 'coeur' ? 'r' : 'o', d - 100, 1000); vole(k, im(IMAGE[id], X - 90, 480, 180, 180, 'filter="url(#ombre)"'), [{ transform: `translate(${(x - X) * .9}px,${(y - 570) * .9}px) scale(.1)`, opacity: 0 }, { transform: 'scale(1.12)', offset: .8 }, { transform: 'none' }], { duration: 850, delay: d }); });
      voile(k, '#04121c', [[0, 0], [.62, 1]], 500, 15300); vole(k, T(800, 300, 'Ton objectif', 54, '#ffc45a') + ['Retrouve', 'ses quatre pièces', 'et réveille le géant !'].map((l, i) => T(800, 400 + i * 88, l, 68, '#fff')).join(''), [{ transform: 'translate(160px,90px) scale(.8)', opacity: 0 }, { transform: 'none' }], { duration: 600, delay: 15600, easing: 'ease-out' });
    } },
    roue: simple([272, 300, 232, 396], 'roue', 'e', 'Bien joué !'), tuyaux: simple([272, 300, 380, 420], 'tuyaux', 'o', 'Elle chante !', 2800),
    verres: simple([1080, 430, 200, 210], 'verres', 'e', 'Tout est net !'), polir: simple([1080, 430, 200, 210], 'polir', 'o', 'L’œil est prêt !'),
    coupe: simple([1006, 346, 224, 362], 'scie', 'o', 'Coupé !'), bouees: simple([1076, 416, 236, 276], 'sonar', 'e', 'Repérée !'),
    coulee: { vue: [610, 340, 330, 420], son: 'coulee', ms: 3400, jouer(k) { vole(k, '<path d="M762 500q20 60 14 110h-22q10-60-8-110z" fill="#ffb030"/>', [{ opacity: 1 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { duration: 1600, fill: 'none' }); lueur(k, 772, 640, 240, 'r', 0, 2200); eclats(k, 772, 620, 40, { d: 300, r: 210, c: ['#ffb030', '#fff'], ms: 1300 }); vole(k, im('maing', 650, 440, 240), [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.1)', offset: .6 }, { transform: 'none' }], { duration: 1100, delay: 2000 }); } },
    remplir: { vue: [620, 220, 360, 500], son: 'remplir', ms: 3600, jouer(k) { const g = vole(k, '<path d="M690 330H910V690H690z" fill="#4fd8e0" opacity=".5"/>', [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 2000 }); g.style.transformBox = 'fill-box'; g.style.transformOrigin = '50% 100%'; vole(k, im('coeur', 700, 300, 200), [{ transform: 'translateY(250px) scale(.85)' }, { transform: 'translateY(20px) scale(.9)', offset: .6 }, { transform: 'scale(1.05)', offset: .8 }, { transform: 'none' }], { duration: 3000 }); lueur(k, 800, 400, 260, 'r', 1900); eclats(k, 800, 400, 26, { d: 2000 }); } },
    'pose-oeil': pose('oeil'), 'pose-main': pose('main'), 'pose-voix': pose('voix'), 'pose-coeur': pose('coeur'),
    eveil: { plein: true, vue: [0, 0, 1600, 900], son: 'eveil', ms: 9000, decor: () => E.quai(null, '', true), jouer(k) { centre();
      k.anime('.corps-geant', serie(24, i => i + ',').split(',').filter(Boolean).map(i => ({ transform: `translate(${i % 2 ? 3 : -3}px,${i % 3 - 1}px)` })), { duration: 2600, delay: 2200 });
      for (let i = 0; i < 6; i++) eclats(k, 560 + i * 96, 560 - i % 3 * 150, 12, { d: 2400 + i * 330, r: 160, c: ['#ffb060', '#9fb6c0', '#fff'] });
      vole(k, im('eveil', 0, 0, 1600, 900), [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 4700 }); voile(k, '#fff3d0', [[0, 0], [.95, .25], [0, 1]], 1900, 4500); ligne(k, 'Le géant se réveille !', 5900, 3000);
    } },
    rendre: { plein: true, vue: [0, 0, 1600, 900], son: 'berceuse', ms: 7000, decor: () => E.DECORS.mer(), jouer(k) { centre(); vole(k, `<circle cx="428" cy="606" r="120" fill="url(#h-r)"/>${im('bebe', 348, 526, 160)}`, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', offset: .2 }, { transform: 'translate(300px,-130px) rotate(-8deg)', offset: .5 }, { transform: 'translate(620px,120px) rotate(6deg)', offset: .8 }, { transform: 'translate(690px,150px)' }], { duration: 5600, delay: 300 }); eclats(k, 1110, 750, 30, { d: 5400, r: 220, c: ['#7ff0e0', '#fff'], ms: 1400 }); ligne(k, 'Le petit glisse dans la main|du géant, puis rejoint sa mère.', 900, 5200); } },
    aube: { plein: true, vue: [0, 0, 1600, 900], son: 'aube', ms: 30200, decor: () => E.affiche(true), jouer(k) { centre();
      voile(k, '#04121c', [[1, 0], [0, 1]], 3000); k.anime('svg > image', [{ transform: 'scale(1.16) translate(20px,20px)' }, { transform: 'none' }], { duration: 29000, easing: 'ease-out' });
      ligne(k, 'Sans son cœur,|le géant ne marchera plus.', 3000, 6500); ligne(k, 'Mais son œil, lui,|ne s’éteindra jamais.', 10000, 6500); ligne(k, 'Depuis cette nuit-là,|c’est lui qui guide les bateaux|de Port-Brume.', 17000, 11500);
    } }
  };
})(window.MJ);
