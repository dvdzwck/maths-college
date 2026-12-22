/* Mini-jeu « Le volcan décapité » (3e · chapitre 16, parties I et III). Jeu de réflexion : 6 volcans sans chrono.
   Le volcan était un cône ; l'éruption a emporté son sommet, un petit cône. L'élève glisse sur la fiche : le rapport k,
   le rayon du cratère, le volume du sommet disparu et le volume du volcan restant (cône tronqué). */
(function (MJ) {
  const { h, shuffle, sound, glisser } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { cone, CONES, fmt, pi, fr, frH, K } = MJ.Sol;
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'dn-stage dn-volcan', titre: 'Le volcan décapité', bouton: '🌋 Boum !',
      consigne: 'Glisse la bonne étiquette dans chaque case de la fiche du volcan.', unite: ['volcan étudié', 'volcans étudiés'], titreFin: 'Vulcanologue confirmé !',
      regles: ['Avant l’éruption, le volcan était un <strong>cône</strong> de sommet S. Le haut a été emporté : c’était un petit cône, réduction du grand.', 'Trouve le rapport k = SO′ ÷ SO, le rayon du cratère, le volume du sommet disparu, puis ce qui reste.'],
      tour(api) {
        if (!sac.length) sac = shuffle(CONES);
        const c = sac.pop(), tour = () => this.tour(api), k = c.p / c.q, r6 = x => Math.round(x * 1e6) / 1e6;
        const k3 = fr(c.p ** 3, c.q ** 3);
        const L = [
          { nom: `Rapport ${K}`, bon: `k:${fr(c.p, c.q)}`, html: frH(c.p, c.q), calc: `k = ${c.h} ÷ ${c.H} = ${fr(c.p, c.q)}` },
          { nom: 'Rayon du cratère', bon: `r:${c.r}`, html: `${fmt(c.r)} m`, calc: `rayon : ${c.R} × ${fr(c.p, c.q)} = ${fmt(c.r)} m` },
          { nom: 'Volume du sommet disparu', bon: `v:${r6(c.v)}`, html: `${pi(c.v)} m³`, calc: `sommet : ${pi(c.V)} × ${k3} = ${pi(c.v)} m³` },
          { nom: 'Volume du volcan restant', bon: `v:${r6(c.reste)}`, html: `${pi(c.reste)} m³`, calc: `reste : ${pi(c.V)} − ${pi(c.v)} = ${pi(c.reste)} m³` }
        ];
        const html = Object.fromEntries(L.map(z => [z.bon, z.html]));
        /* Intrus : volume multiplié par k ou k² au lieu de k³, rapport à l'envers */
        const intrus = [[`v:${r6(c.V * k)}`, `${pi(r6(c.V * k))} m³`], [`v:${r6(c.V * k * k)}`, `${pi(r6(c.V * k * k))} m³`], [`k:${fr(c.q, c.p)}`, frH(c.q, c.p)], [`k:${fr(c.q - c.p + 1, c.q + 1)}`, frH(c.q - c.p + 1, c.q + 1)]].filter(([id]) => !(id in html) && Number.isInteger(Number(id.slice(2)) || 0));
        shuffle(intrus).slice(0, 3).forEach(([id, t]) => { html[id] = t; });
        let fait = false;
        const cases = L.map(z => h('button', { class: 'dn-case', type: 'button', 'aria-label': 'Case à remplir' }, '…'));
        const vider = q => { delete q.dataset.v; q.textContent = '…'; q.classList.remove('plein'); };
        cases.forEach(q => q.addEventListener('click', () => { if (!fait && q.dataset.v) { vider(q); maj(); } }));
        const mettre = (q, id) => { if (fait) return; q.dataset.v = id; q.innerHTML = html[id]; q.classList.add('plein'); sound('pop'); maj(); };
        const banque = h('div', { class: 'q-etiquettes' }, shuffle(Object.keys(html)).map(id => {
          const b = h('span', { class: 'etiquette', tabindex: 0, role: 'button', html: html[id] });
          glisser(b, { cibles: () => cases, poser: q => mettre(q, id), toucher: () => { const q = cases.find(z => !z.dataset.v); if (q) mettre(q, id); } });
          return b;
        }));
        const ok = h('button', { class: 'btn', type: 'button', disabled: true, onclick: valider }, '🌋 Vérifier');
        function maj() { ok.disabled = fait || cases.some(q => !q.dataset.v); }
        function valider() {
          if (fait || api.fini()) return;
          fait = true; ok.disabled = true;
          const justes = cases.map((q, i) => q.dataset.v === L[i].bon);
          cases.forEach((q, i) => { q.classList.add(justes[i] ? 'ok' : 'ko'); if (!justes[i]) q.innerHTML = `<s>${q.innerHTML}</s> ${L[i].html}`; });
          if (justes.every(Boolean)) { api.bon(L.map(z => z.calc).join(' ; ') + '.'); api.plus(2600, tour); }
          else { api.faux(L.filter((z, i) => !justes[i]).map(z => z.calc).join(' ; ') + '.'); api.plus(6000, tour); }
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'dn-cartel', html: `<strong>Avant l’éruption : un cône de volume ${pi(c.V)} m³</strong><small>SO = ${c.H} m, rayon de la base ${c.R} m. Le sommet a disparu sur SO′ = ${c.h} m.</small>` }),
          h('div', { class: 'dn-cote' },
            h('div', { class: 'dn-etabli', html: cone({ H: c.H, R: c.R, h: c.h, px: 180, sommet: false, lab: { H: `${c.H} m`, h: `${c.h} m`, R: `${c.R} m` } }) }),
            h('table', { class: 'dn-tab dn-fiche' }, ...L.map((z, i) => h('tr', {}, h('th', { html: z.nom }), h('td', {}, cases[i]))))),
          banque, h('div', { class: 'row dn-boutons' }, ok));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.dnvolcan = mount;
})(window.MJ);
