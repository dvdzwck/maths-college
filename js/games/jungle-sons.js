/* Sons des univers du cycle 2 : MJ.Sons. Aucun son ne vient d'un autre site.
     MJ.Sons.parler(texte)   lit un texte avec la voix enregistrée (fichiers sons/voix-*.mp3, faits par outils/voix.py)
     MJ.Sons.taire()         arrête la voix
     MJ.Sons.parle()         vrai pendant que la voix parle ou se charge
   Les sons des jeux (bien, raté, clic…) remplacent ceux du site quand la page est dans un univers du primaire.
   L'ambiance de l'univers (oiseaux et ruisseau, feu de bois et boîte à musique, vent et flûte, ou oiseaux et guitare) démarre au premier toucher et baisse pendant que la voix parle.
   Les sons des jeux et l'ambiance sont rangés dans des fichiers .js pour marcher aussi quand on ouvre index.html
   sans serveur. La voix, trop lourde pour cela, est alors remplacée par celle de l'appareil. */
(function (MJ) {
  const { h } = MJ.U, CLE = 'mj.ambiance', FORT = .34, BAS = .09;
  const Contexte = window.AudioContext || window.webkitAudioContext;
  const S = { index: {}, effets: {}, boucles: {} };
  const UNIVERS = { jungle: 'les bruits de la jungle', noel: 'l’ambiance de Noël', chevaliers: 'l’ambiance du château', abeilles: 'l’ambiance de la ruche' }; // sons/ambiance-<univers>.js
  MJ.Sons = S;
  S.peutParler = !!Contexte;
  let ctx = null, sortie = null;
  const audio = () => {
    if (!ctx) { ctx = new Contexte(); sortie = ctx.createGain(); sortie.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  const univers = () => { const t = document.body.dataset.theme; return UNIVERS[t] ? t : ''; };

  /* ---------- Fichiers : chargés une seule fois, quand on en a besoin ---------- */
  const dossier = document.currentScript.src.replace(/js\/games\/[^/]*$/, 'sons/');
  const charges = {};
  const charger = nom => charges[nom] = charges[nom] || new Promise((ok, non) => {
    const s = document.createElement('script');
    s.src = `${dossier}${nom}.js`; s.onload = ok;
    s.onerror = () => { delete charges[nom]; s.remove(); non(new Error(nom)); };
    document.head.append(s);
  });
  const garder = (memoire, cle, faire) => {
    if (!memoire.has(cle)) { const p = faire(); memoire.set(cle, p); p.catch(() => memoire.delete(cle)); }
    return memoire.get(cle);
  };
  const decoder = octets => new Promise((ok, non) => { audio().decodeAudioData(octets, ok, non); });
  const sonsEnTexte = new Map(), phrasesLues = new Map(), entiers = new Map();
  const depuisTexte = b64 => garder(sonsEnTexte, b64, () => decoder(Uint8Array.from(atob(b64), c => c.charCodeAt(0)).buffer));
  /* Une phrase : on demande seulement son morceau du fichier ; si le serveur envoie tout le fichier, on le garde. */
  const phrase = p => garder(phrasesLues, p, async () => {
    const [nom, debut, taille] = S.index[p];
    if (entiers.has(nom)) return decoder(entiers.get(nom).slice(debut, debut + taille));
    const r = await fetch(`${dossier}${nom}.mp3`, { headers: { Range: `bytes=${debut}-${debut + taille - 1}` } });
    if (!r.ok) throw new Error(`${nom} : ${r.status}`);
    const recu = await r.arrayBuffer();
    if (r.status === 206) return decoder(recu);
    entiers.set(nom, recu);
    return decoder(recu.slice(debut, debut + taille));
  });

  /* ---------- Voix ---------- */
  /* Découpe un texte en phrases ; chaque phrase a son enregistrement. outils/voix.py utilise les mêmes phrases. */
  S.phrases = texte => texte.replace(/’/g, "'").replace(/\s+/g, ' ').split(/(?<=[.?!])\s+/).map(p => p.trim()).filter(p => /[\p{L}\d]/u.test(p));
  /* La même phrase, avec ou sans point final : une consigne lue sur la page se termine toujours par un point. */
  const connue = p => [p, p.replace(/\.$/, ''), `${p}.`].find(x => S.index[x]) || p;
  let parole = 0, enCours = [], occupe = false;
  S.parle = () => occupe || !!(window.speechSynthesis && speechSynthesis.speaking);
  S.taire = () => { parole++; occupe = false; enCours.forEach(s => { try { s.stop(); } catch { /* déjà fini */ } }); enCours = []; if (window.speechSynthesis) speechSynthesis.cancel(); volume(FORT); };
  S.parler = async texte => {
    S.taire();
    if (!S.peutParler) return;
    const moi = parole, c = audio(), l = S.phrases(texte).map(connue), manque = l.filter(p => !S.index[p]);
    if (manque.length) { console.warn('Phrase non enregistrée :', manque); return secours(texte); }
    occupe = true;
    try {
      const sons = await Promise.all(l.map(phrase));
      if (moi !== parole) return;
      volume(BAS);
      let t = c.currentTime + .08;
      sons.forEach((b, i) => {
        const s = c.createBufferSource(); s.buffer = b; s.connect(sortie); s.start(t); t += b.duration + .22; enCours.push(s);
        if (i === sons.length - 1) s.onended = () => { if (moi === parole) { enCours = []; occupe = false; volume(FORT); } };
      });
    } catch { if (moi === parole) { occupe = false; secours(texte); } }
  };
  /* Texte pas encore enregistré (nouveau chapitre) : voix de l'appareil */
  const secours = texte => {
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(texte); u.lang = 'fr-FR'; u.rate = .9; speechSynthesis.speak(u);
  };

  /* ---------- Sons des jeux ---------- */
  const ancien = MJ.U.sound;
  MJ.U.sound = type => {
    if (!univers() || !Contexte) return ancien(type);
    if (MJ.U.muted) return;
    const n = S.effets[type] ? type : 'pop', v = S.effets[n]; if (!v) return;
    const c = audio();
    depuisTexte(v[Math.floor(performance.now()) % v.length]).then(b => { const s = c.createBufferSource(); s.buffer = b; s.connect(sortie); s.start(); }).catch(() => {});
  };

  /* ---------- Ambiance ---------- */
  let voulue = true, source = null, joue = '', gain = null, reveil = false;
  try { voulue = localStorage.getItem(CLE) !== '0'; } catch { /* stockage bloqué */ }
  function volume(v) { if (gain) gain.gain.setTargetAtTime(v, ctx.currentTime, .35); }
  const doitJouer = () => voulue && reveil && univers() && !MJ.U.muted && !document.hidden;
  async function ajuster() {
    if (!Contexte) return;
    const u = univers();
    bouton.hidden = !u;
    bouton.setAttribute('aria-pressed', voulue);
    if (u) bouton.title = `${voulue ? 'Couper' : 'Mettre'} ${UNIVERS[u]}`;
    if (source && (!doitJouer() || joue !== u)) { const s = source; source = null; volume(0); gain = null; setTimeout(() => s.stop(), 900); }
    if (!doitJouer() || source) return;
    try {
      const c = audio(); await charger(`ambiance-${u}`); const b = await depuisTexte(S.boucles[u].son);
      if (!doitJouer() || source || univers() !== u) return;
      joue = u;
      gain = c.createGain(); gain.gain.value = 0; gain.connect(sortie);
      source = c.createBufferSource(); source.buffer = b; source.loop = true;
      source.loopStart = .1; source.loopEnd = .1 + S.boucles[u].duree; // après la boucle, le fichier reprend son début : on n'entend pas la reprise
      source.connect(gain); source.start(0, .1); volume(FORT);
    } catch { source = null; }
  }
  const bouton = h('button', { class: 'icon-btn jg-ambiance', type: 'button', 'aria-label': 'Bruits de fond', hidden: true, html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C3 10 9 4 20 4c0 11-6 17-16 16zM4 20 14 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    onclick: () => { voulue = !voulue; reveil = true; try { localStorage.setItem(CLE, voulue ? '1' : '0'); } catch { /* stockage bloqué */ } ajuster(); } });
  const son = document.getElementById('btn-son');
  if (Contexte && son) {
    son.before(bouton);
    son.addEventListener('click', () => setTimeout(() => { if (MJ.U.muted) S.taire(); ajuster(); }, 0));
    addEventListener('pointerup', () => { if (!reveil) { reveil = true; ajuster(); } });
    addEventListener('keydown', () => { if (!reveil) { reveil = true; ajuster(); } });
    document.addEventListener('visibilitychange', () => { if (document.hidden) S.taire(); ajuster(); });
    new MutationObserver(ajuster).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    ajuster();
  }
})(window.MJ);
