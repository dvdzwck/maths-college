/* Mini-jeu « Les serrures du coffre » (3e · arithmétique, partie I : critères de divisibilité).
   Le coffre-fort de l'agence a six serrures marquées 2, 3, 4, 5, 9 et 10. Le code du jour est un nombre :
   active exactement les serrures qui le divisent (chiffre des unités, somme des chiffres, deux derniers chiffres), puis ouvre le coffre.
   Jeu de réflexion : 8 coffres, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;
  const SERRURES = [2, 3, 4, 5, 9, 10];

  function mount(root, { art, scoreId, backHref }) {
    const { fmt } = MJ.Arith;
    const somme = n => String(n).split('').reduce((s, c) => s + Number(c), 0);
    /* Un code qui a au moins une serrure, avec des cas variés (divisible par 9 mais pas par 2, par 4 mais pas par 5…) */
    const tirer = () => {
      const forme = pick(['libre', 'libre', 'neuf', 'dix', 'quatre']);
      let n;
      for (let essai = 0; essai < 50; essai++) {
        if (forme === 'neuf') n = 9 * rand(13, 1100);
        else if (forme === 'dix') n = 10 * rand(12, 999);
        else if (forme === 'quatre') n = 4 * rand(30, 2400);
        else n = rand(120, 9990);
        if (SERRURES.some(d => n % d === 0) && n >= 100) break;
      }
      return n;
    };
    const explication = n => {
      const u = n % 10, s = somme(n), dd = n % 100;
      const r = [`unités ${u}${u % 2 ? ' : impair' : ' : pair'}${u === 0 ? ', donc 2, 5 et 10' : u === 5 ? ', donc 5' : ''}`,
        `somme des chiffres ${String(n).split('').join(' + ')} = ${s}${s % 9 === 0 ? ' : multiple de 9 (et de 3)' : s % 3 === 0 ? ' : multiple de 3, pas de 9' : ' : ni 3 ni 9'}`,
        `deux derniers chiffres ${String(dd).padStart(2, '0')}${dd % 4 === 0 ? ' : multiple de 4' : ' : pas un multiple de 4'}`];
      return r.join(' ; ') + '.';
    };

    return MJ.Agents.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 coffres sans chrono
      scoreId, backHref, classe: 'ag-coffre-jeu', titre: 'Les serrures du coffre', bouton: '🔐 Au coffre !',
      consigne: 'Active les serrures des nombres qui divisent le code, puis ouvre le coffre.', unite: ['coffre ouvert', 'coffres ouverts'],
      regles: ['Le coffre a six serrures : 2, 3, 4, 5, 9 et 10. Active <strong>exactement</strong> celles qui divisent le code du jour, puis ouvre le coffre.',
        'Utilise les critères : chiffre des unités (2, 5, 10), somme des chiffres (3, 9), nombre formé par les deux derniers chiffres (4).'],
      tour(api) {
        const n = tirer(), bons = SERRURES.filter(d => n % d === 0);
        const actives = new Set();
        let fait = false;
        const boutons = SERRURES.map(d => {
          const bt = h('button', { class: 'ag-serrure', type: 'button', 'aria-pressed': 'false' }, h('span', {}, String(d)));
          bt.addEventListener('click', () => {
            if (fait || api.fini()) return;
            if (actives.has(d)) actives.delete(d); else actives.add(d);
            bt.setAttribute('aria-pressed', String(actives.has(d)));
            MJ.U.sound('pop');
          });
          return bt;
        });
        const coffre = h('div', { class: 'ag-coffre' },
          h('img', { src: art.img.coffre, alt: '', class: 'ag-coffre-img' }),
          h('div', { class: 'ag-code' }, h('small', {}, 'Code du jour'), h('strong', {}, fmt(n))),
          h('img', { src: art.img.empreinte, alt: '', class: 'ag-empreinte' }));
        const ouvrir = h('button', { class: 'btn', type: 'button' }, '🔓 Ouvrir le coffre');
        ouvrir.addEventListener('click', () => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = bons.length === actives.size && bons.every(d => actives.has(d));
          boutons.forEach((bt, i) => { const d = SERRURES[i]; bt.classList.add(n % d === 0 ? 'ag-div' : 'ag-pasdiv'); if (actives.has(d) !== (n % d === 0)) bt.classList.add('ag-erreur'); });
          const msg = `${fmt(n)} est divisible par ${bons.join(', ')} : ${explication(n)}`;
          if (ok) { coffre.classList.add('ag-ouvert'); api.bon(msg); api.plus(2200, () => this.tour(api)); }
          else { coffre.classList.add('ag-bloque'); api.faux(msg); api.plus(4200, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ag-coffre-zone' }, coffre, h('div', { class: 'ag-serrures' }, ...boutons)), h('div', { class: 'ag-actions' }, ouvrir));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.serrures = mount;
})(window.MJ);
