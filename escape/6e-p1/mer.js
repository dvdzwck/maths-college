/* La mer du « Réveil de la cité d’Ys » : on pilote le sous-marin librement (toucher ou maintenir, flèches du clavier), la caméra le suit.
   E.Mer = { decor(), accoster(lieu), vers(x, y), sonar(), profondeur() }. La position est gardée dans la partie (S.mer). */
(function (MJ) {
  const E = MJ.Escape, IMG = E.IMG, calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DOCK = { archives: [620, 1470], halle: [1265, 1790], beffroi: [1800, 1240], ecluses: [2400, 1790], etoiles: [2965, 1330], epave: [3400, 1840] };
  const NOM = { archives: 'Archives', halle: 'Halle', beffroi: 'Beffroi', ecluses: 'Écluses', etoiles: 'Dôme', epave: 'Épave' };
  const HAUT = 196, BAS = 1985, VMAX = 640;
  /* [image, largeur, x, y, amplitude, vitesse, regarde vers la droite ?, opacité] */
  const NAGE = [['baleine', 520, 2350, 760, 1000, 26, 0, .75], ['espadon', 230, 900, 560, 700, 95, 1, 1], ['dauphin', 170, 2700, 330, 600, 120, 0, 1], ['idole', 62, 1500, 1120, 380, 50, 0, 1], ['idole', 54, 1430, 1165, 380, 50, 0, 1], ['idole', 58, 1560, 1180, 380, 50, 0, 1], ['ange', 66, 760, 1180, 320, 38, 1, 1], ['ange', 56, 840, 1230, 320, 38, 1, 1], ['bleu', 64, 2620, 1180, 360, 60, 1, 1], ['bleu', 52, 2700, 1130, 360, 60, 1, 1], ['tonneau', 96, 3250, 1500, 260, 30, 0, 1], ['meduse', 90, 1180, 800, 60, 9, 1, .85], ['meduse', 66, 2060, 960, 50, 8, 1, .85], ['meduse', 80, 3180, 900, 60, 9, 1, .85]];
  const p = { x: 1800, y: HAUT, vx: 0, vy: 0, sens: 1 }, cam = { x: 1800, y: 600 }, touches = {};
  let but = null, quai = null, depuis = 0, doigt = null, boucle = 0, glisse = 0, sonar = 0, bul = 0, avantT = 0;

  /* Le ronron du moteur suit la vitesse */
  let C = null, gain = null, charge = false;
  const moteur = async v => {
    if (gain) { gain.gain.setTargetAtTime(MJ.U.muted ? 0 : Math.min(.3, v / VMAX * .3), C.currentTime, .15); return; }
    if (charge || v < 30 || MJ.U.muted || !E.BRUITS.moteur) return; charge = true;
    try {
      C = new (window.AudioContext || window.webkitAudioContext)(); const u = E.BRUITS.moteur, b = u.startsWith('data:') ? Uint8Array.from(atob(u.split(',')[1]), c => c.charCodeAt(0)).buffer : await (await fetch(u)).arrayBuffer();
      const s = C.createBufferSource(), g = C.createGain(); s.buffer = await C.decodeAudioData(b); s.loop = true; s.loopStart = .1; s.loopEnd = Math.min(2.5, s.buffer.duration); g.gain.value = 0; s.connect(g).connect(C.destination); s.start(); gain = g;
    } catch { /* pas de son */ }
  };

  const nbPerles = () => E.etat().objets.filter(o => /^p\d$/.test(o)).length;
  const reveils = () => Object.keys(E.QUARTIERS).filter(E.eveille).length;
  const plonge = () => E.fait('plongee');
  const fond = () => { const d = E.donnees('plongee'); return d ? d.p[2] : 2000; };
  const profondeur = () => Math.max(0, Math.round((p.y - HAUT) / (BAS - HAUT) * fond()));

  function decor() {
    setTimeout(lancer, 0);
    return `<div class="mer"><div class="plan"><div class="fond"></div>${NAGE.map(([n, w, , , , , , o]) => `<img class="nage n-${n}" src="${IMG[n]}" width="${w}" alt="" style="opacity:${o}">`).join('')}${E.monde()}<div class="noir"></div><div class="engin"><div class="tangue"><div class="phares"></div><img class="corps-sub" src="${IMG.sub}" alt="Ton sous-marin"></div></div><i class="but-fleche"></i></div><div class="sonar"></div>
      <div class="manettes">${plonge() && Object.keys(E.etat().vus).length < 2 ? 'Touche l’eau, ou garde le doigt appuyé, pour piloter. Les flèches du clavier marchent aussi. Touche un bâtiment pour t’y amarrer.' : ''}</div>${plonge() ? '' : '<button class="btn plonger" type="button" data-z="plongee">Préparer la plongée</button>'}</div>`;
  }

  function lancer() {
    const mer = document.querySelector('.scene .mer'); if (!mer || mer.dataset.ok) return; mer.dataset.ok = 1;
    const S = E.etat(), $ = q => mer.querySelector(q), plan = $('.plan'), engin = $('.engin'), corps = $('.corps-sub'), tangue = $('.tangue'), noir = $('.noir'), nage = [...mer.querySelectorAll('.nage')], son = $('.sonar'), marque = $('.but-fleche');
    if (S.mer) [p.x, p.y] = S.mer; else [p.x, p.y] = [1800, HAUT]; if (!plonge()) p.y = HAUT; p.vx = p.vy = 0; but = quai = doigt = null;
    let W = 0, H = 0, k = 1; const mesurer = () => { W = mer.clientWidth; H = mer.clientHeight; k = Math.max(H / 900, W / 1700); }; mesurer();
    const cadrer = f => { const w = W / k, h = H / k, x = Math.max(w / 2, Math.min(3600 - w / 2, p.x)), y = Math.max(h / 2, Math.min(2100 - h / 2, p.y + (plonge() ? 0 : 160))); cam.x += (x - cam.x) * f; cam.y += (y - cam.y) * f; }; cadrer(1);
    const monde = e => { const b = mer.getBoundingClientRect(); return [(e[0] - b.left - W / 2) / k + cam.x, (e[1] - b.top - H / 2) / k + cam.y]; };
    noir.style.opacity = [.88, .68, .48, .28, .08][reveils()];
    mer.addEventListener('scroll', () => { mer.scrollLeft = mer.scrollTop = 0; });
    mer.addEventListener('pointerdown', e => { glisse = 0; if (E.occupe() || e.target.closest('button')) return; if (!plonge()) { E.dire('Il faut d’abord préparer la plongée : touche le bouton.'); return; } doigt = [e.clientX, e.clientY]; quai = null; });
    mer.addEventListener('pointermove', e => { if (doigt) { glisse += Math.hypot(e.clientX - doigt[0], e.clientY - doigt[1]); doigt = [e.clientX, e.clientY]; } });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => mer.addEventListener(t, () => { if (doigt && but) { marque.style.transform = `translate(${but[0]}px,${but[1]}px)`; marque.classList.remove('vu'); void marque.offsetWidth; marque.classList.add('vu'); } doigt = null; }));
    cancelAnimationFrame(boucle); avantT = 0;
    const pas = t => {
      if (!mer.isConnected) { moteur(0); return; }
      boucle = requestAnimationFrame(pas); const dt = Math.min(.05, avantT ? (t - avantT) / 1000 : .016); avantT = t;
      if (mer.clientWidth !== W || mer.clientHeight !== H) { mesurer(); cadrer(1); }
      const ferme = !!document.querySelector('.voile'); if (ferme) doigt = null;
      if (doigt) but = monde(doigt);
      const dx = (touches.ArrowRight ? 1 : 0) - (touches.ArrowLeft ? 1 : 0), dy = (touches.ArrowDown ? 1 : 0) - (touches.ArrowUp ? 1 : 0);
      if ((dx || dy) && !ferme && plonge()) { quai = null; but = [p.x + dx * 260, p.y + dy * 260]; } else if (touches.fin) { but = null; touches.fin = false; }
      let ux = 0, uy = 0;
      if (but && plonge()) { const a = but[0] - p.x, b = but[1] - p.y, d = Math.hypot(a, b), v = Math.min(VMAX, d * 2.4); if (d > 4) { ux = a / d * v; uy = b / d * v; } else but = null; }
      p.vx += (ux - p.vx) * Math.min(1, dt * 4); p.vy += (uy - p.vy) * Math.min(1, dt * 4); p.x = Math.max(80, Math.min(3520, p.x + p.vx * dt)); p.y = Math.max(HAUT, Math.min(BAS, p.y + p.vy * dt)); S.mer = [Math.round(p.x), Math.round(p.y)];
      const v = Math.hypot(p.vx, p.vy); moteur(v); if (Math.abs(p.vx) > 14) p.sens = p.vx > 0 ? 1 : -1;
      cadrer(Math.min(1, dt * 3.5));
      plan.style.transform = `scale(${k}) translate(${(W / 2 / k - cam.x).toFixed(1)}px,${(H / 2 / k - cam.y).toFixed(1)}px)`;
      const houle = Math.sin(t / 700) * (plonge() ? 5 : 8);
      engin.style.transform = `translate(${p.x.toFixed(1)}px,${(p.y + houle).toFixed(1)}px)`; tangue.style.transform = `scaleX(${p.sens}) rotate(${(p.vy / VMAX * 22).toFixed(1)}deg)`;
      noir.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) scale(${1 + Math.max(0, 1 - (p.y - HAUT) / 800) * 1.6})`;
      if (!calme() || !nage[0].style.transform) NAGE.forEach(([n, , x, y, a, vi, dr], i) => { const w = vi / a, s = Math.sin(t / 1000 * w + i * 1.7), c = Math.cos(t / 1000 * w + i * 1.7) > 0 ? 1 : -1; nage[i].style.transform = n === 'meduse' ? `translate(${x + s * a}px,${y + Math.sin(t / 1600 + i) * 40}px)` : `translate(${(x + s * a).toFixed(1)}px,${(y + Math.sin(t / 1300 + i) * 16).toFixed(1)}px) scaleX(${c * (dr ? 1 : -1)})`; });
      if (v > 90 && t > bul && !calme()) { bul = t + 130; const b = document.createElement('i'); b.className = 'b'; const r = 7 + Math.random() * 14; b.style.cssText = `width:${r}px;height:${r}px;left:${p.x - p.sens * 74}px;top:${p.y + Math.random() * 20}px`; plan.append(b); setTimeout(() => b.remove(), 2200); }
      const pr = document.querySelector('.hud .prof-m'); if (pr) { const s = E.fr(profondeur()) + ' m'; if (pr.textContent !== s) pr.textContent = s; }
      /* Perles chantantes : il suffit de passer dessus */
      E.PERLES.forEach(([x, y], i) => { if (Math.hypot(p.x - x, p.y - y) < 92 && !E.a('p' + i)) { S.objets.push('p' + i); const n = nbPerles(); E.bruitage('perle' + n); mer.querySelector(`[data-z="p${i}"]`)?.remove(); E.dire(n === 6 ? 'La sixième perle ! Elles chantent toutes ensemble. Porte-les vite à l’épave.' : `Une perle chantante ! ${n} sur 6. Écoute : chacune a sa note.`); } });
      /* Sonar : des étiquettes au bord de l’écran montrent où sont les lieux */
      if (sonar > t || son.childElementCount) {
        if (sonar <= t) son.replaceChildren(); else { if (!son.childElementCount) son.innerHTML = Object.keys(DOCK).map(q => `<b class="${E.QUARTIERS[q] && E.eveille(q) ? 'eveil' : ''}">${NOM[q]}</b>`).join('');
          Object.keys(DOCK).forEach((q, i) => { const x = (DOCK[q][0] - cam.x) * k + W / 2, y = (DOCK[q][1] - cam.y) * k + H / 2; son.children[i].style.transform = `translate(${Math.max(58, Math.min(W - 58, x))}px,${Math.max(30, Math.min(H - 30, y))}px) translate(-50%,-50%)`; }); }
      }
      if (quai && !E.occupe()) { const [x, y] = DOCK[quai]; if (Math.hypot(p.x - x, p.y - y) < 26 || t - depuis > 7000) { const q = quai; quai = but = null; moteur(0); E.aller(q); } }
    };
    boucle = requestAnimationFrame(pas);
  }
  document.addEventListener('keydown', e => { if (/^Arrow/.test(e.key) && document.querySelector('.scene .mer') && !document.querySelector('.voile')) { touches[e.key] = true; e.preventDefault(); } });
  document.addEventListener('keyup', e => { if (touches[e.key]) { touches[e.key] = false; touches.fin = true; } });
  window.addEventListener('blur', () => { Object.keys(touches).forEach(q => { touches[q] = false; }); });

  E.Mer = {
    decor, profondeur, nbPerles, reveils,
    accoster(q) { if (!plonge()) return E.ouvrir('plongee'); if (glisse > 60) { glisse = 0; return; } quai = q; but = DOCK[q].slice(); depuis = performance.now(); E.dire(`Cap sur ${{ archives: 'les Archives', halle: 'la Halle aux perles', beffroi: 'le Beffroi', ecluses: 'les Écluses', etoiles: 'le Dôme des étoiles', epave: 'l’Épave' }[q]} !`); },
    vers(i) { if (plonge() && glisse <= 60) but = E.PERLES[i].slice(); },
    sonar() { if (!document.querySelector('.scene .mer')) return E.dire('Le sonar marche seulement en mer. Sors par le sas, en bas à gauche.'); if (!plonge()) return E.dire('Le sonar marche une fois sous l’eau.'); E.bruitage('sonar'); sonar = performance.now() + 6000; E.dire('Bip… bip… Le sonar montre tous les lieux pendant six secondes.'); }
  };
})(window.MJ);
