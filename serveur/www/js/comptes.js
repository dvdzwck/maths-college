/* Comptes des familles, côté navigateur. Chargé seulement sur le site hébergé (voir serveur/assembler.mjs),
   après js/store.js et avant les jeux et js/app.js.
   - demande au serveur qui est connecté, ce qui est en libre accès et les scores ;
   - remplace MJ.Store : les scores d'un enfant connecté partent sur le serveur, ceux d'un visiteur restent sur l'appareil ;
   - charge les fichiers d'un chapitre à son ouverture, ou affiche la page « réservé » ;
   - pages #/connexion, #/inscription, #/famille, #/progression, #/confirmer/…, #/motdepasse/…, #/email/…, #/confidentialite, #/mentions.
   js/app.js appelle avant(parties, app) et apres(parties, app) à chaque changement de page. */
(function (MJ) {
  const { h, $ } = MJ.U, S = MJ.Store;
  let etat = null, panne = false;
  const charges = new Set();
  const redessiner = () => window.dispatchEvent(new HashChangeEvent('hashchange'));
  const aller = hash => { if (location.hash === hash) redessiner(); else location.hash = hash; };
  const enfant = () => (etat && etat.qui && etat.qui.genre === 'enfant' ? etat.qui : null);
  const parent = () => (etat && etat.qui && etat.qui.genre === 'parent' ? etat.qui : null);

  /* ---------- Serveur ---------- */
  async function api(action, donnees = {}) {
    let r;
    try { r = await fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-MJ': '1' }, body: JSON.stringify({ action, ...donnees }), credentials: 'same-origin' }); }
    catch { throw Object.assign(new Error('Pas de connexion à Internet. Réessaie.'), { reseau: true }); }
    const d = await r.json().catch(() => ({ erreur: 'Le serveur ne répond pas bien. Réessaie.' }));
    if (!r.ok || !d.ok) throw Object.assign(new Error(d.erreur || 'Erreur'), { code: r.status, reseau: r.status >= 500 });
    return d;
  }
  async function rafraichir() {
    try { etat = await api('etat'); panne = false; } catch { panne = true; etat = etat || { libre: [], complet: false, annonce: '', qui: null }; }
    barre(); annonce();
    if (enfant()) vider();
  }
  const ouvert = id => !!etat && (etat.complet || etat.libre.includes(id));

  /* ---------- Scores ---------- */
  const local = { pseudo: S.pseudo, scores: S.scores, best: S.best, record: S.record };
  S.pseudo = () => (enfant() ? enfant().pseudo : local.pseudo());
  /* Un visiteur reçoit un pseudo au hasard : rien à remplir avant de jouer */
  S.ask = suite => { if (!suite) return; if (!S.pseudo()) S.setPseudo(S.randomPseudo()); suite(); };
  S.best = id => { const e = enfant(); return e ? (e.scores[id] ? e.scores[id].r : null) : local.best(id); };
  let attente = null;   // partie finie dont les étoiles arrivent avec l'écran de fin
  S.record = (id, score) => {
    const e = enfant();
    if (!e) return local.record(id, score);
    const s = e.scores[id] = e.scores[id] || { r: score, e: null, n: 0 };
    s.r = Math.max(s.r, score); s.n++; s.d = new Date().toISOString().slice(0, 10);
    partir();
    const p = attente = { jeu: id, score, etoiles: null };
    setTimeout(() => { if (attente === p) partir(); }, 1500);
    return s.r;
  };
  function partir() { if (!attente) return; const p = attente; attente = null; file(f => f.push(p)); vider(); }
  /* File d'envoi gardée sur l'appareil : une coupure d'Internet ne fait pas perdre la partie */
  const cleFile = () => 'mj.envoi.' + (enfant() ? enfant().pseudo : '');
  function file(modif) { let f = []; try { f = JSON.parse(localStorage.getItem(cleFile()) || '[]'); } catch {} if (modif) { modif(f); try { localStorage.setItem(cleFile(), JSON.stringify(f.slice(-200))); } catch {} } return f; }
  let envoi = false;
  async function vider() {
    if (envoi || !enfant()) return;
    envoi = true;
    try {
      for (let f = file(); f.length && enfant(); f = file()) {
        try { await api('score', f[0]); } catch (e) { if (e.reseau || e.code === 429 || e.code === 401) { if (e.code === 401) { envoi = false; await rafraichir(); } return; } }
        file(x => x.shift());
      }
    } finally { envoi = false; }
  }
  window.addEventListener('online', vider);

  const fin = MJ.U.endScreen;
  MJ.U.endScreen = function (o) {
    const s = o.stars, e = enfant();
    if (attente) { attente.etoiles = s >= 1 && s <= 3 ? s : null; if (e) { const x = e.scores[attente.jeu]; x.e = Math.max(x.e || 0, attente.etoiles || 0) || null; } partir(); }
    if (!e && etat && !panne) o = { ...o, message: (o.message || '') + '<br><a class="cpt-garder" href="#/inscription">Crée un compte gratuit pour garder tes scores</a>' };
    return fin.call(this, o);
  };

  /* ---------- Barre du haut et annonce ---------- */
  const compte = h('a', { class: 'btn small cpt-bouton', href: '#/connexion' }, 'Se connecter');
  $('.topbar-right').append(compte);
  $('#pseudo-chip').hidden = true;
  function barre() {
    const e = enfant(), p = parent();
    compte.textContent = e ? `★ ${e.pseudo}` : p ? 'Ma famille' : 'Se connecter';
    compte.href = e ? '#/progression' : p ? '#/famille' : '#/connexion';
  }
  function annonce() {
    const a = $('.cpt-annonce'); if (a) a.remove();
    if (etat.annonce) $('#app').before(h('p', { class: 'cpt-annonce', role: 'status' }, etat.annonce));
  }

  /* ---------- Formulaires ---------- */
  let num = 0;
  const champ = (label, attrs, aide) => { const id = 'cpt' + ++num; const el = attrs.options ? h('select', { id, name: attrs.name }, attrs.options.map(([v, t]) => { const o = h('option', { value: v }, t); o.selected = v === attrs.value; return o; })) : h('input', { id, required: true, ...attrs }); return h('div', { class: 'cpt-champ' }, h('label', { for: id }, label), el, aide ? h('small', {}, aide) : null); };
  const coche = (name, ...texte) => h('label', { class: 'cpt-coche' }, h('input', { type: 'checkbox', name, required: true }), h('span', {}, ...texte));
  function formulaire(champs, bouton, envoyer) {
    const err = h('p', { class: 'cpt-erreur', role: 'alert' }), b = h('button', { class: 'btn', type: 'submit' }, bouton);
    const f = h('form', { class: 'cpt-form' }, ...champs, err, b);
    f.addEventListener('submit', async ev => {
      ev.preventDefault(); err.textContent = ''; b.disabled = true;
      const d = {}; for (const i of f.elements) if (i.name) d[i.name] = i.type === 'checkbox' ? i.checked : i.value;
      try { await envoyer(d, f); } catch (e) { err.textContent = e.message; } finally { b.disabled = false; }
    });
    return f;
  }
  const email = { type: 'email', name: 'email', autocomplete: 'email', maxlength: 190 };
  const nouveauMdp = (name = 'mdp') => ({ type: 'password', name, autocomplete: 'new-password', minlength: 10, maxlength: 200 });
  const ancienMdp = { type: 'password', name: 'mdp', autocomplete: 'current-password', maxlength: 200 };
  const codeCh = { type: 'text', name: 'code', inputmode: 'numeric', pattern: '[0-9]{4}', maxlength: 4, autocomplete: 'off', title: '4 chiffres' };
  const niveaux = () => MJ.DATA.niveaux.filter(n => n.ouvert).map(n => [n.id, n.nom]);
  const carte = (...c) => h('section', { class: 'cpt-carte' }, ...c);
  const message = (titre, texte, ...plus) => carte(h('h1', {}, titre), h('p', {}, texte), ...plus);
  const demander = (titre, texte, champs, bouton, action) => MJ.U.modal(h('div', {}, h('h2', {}, titre), texte ? h('p', {}, texte) : null, formulaire(champs, bouton, async d => { await action(d); MJ.U.closeModal(); }), h('button', { class: 'btn ghost small', onclick: MJ.U.closeModal }, 'Annuler')));
  async function entrer(hash) { await rafraichir(); aller(hash); }

  /* ---------- Pages ---------- */
  const pages = {
    connexion(app) {
      if (enfant()) return aller('#/progression'); if (parent()) return aller('#/famille');
      app.append(h('h1', {}, 'Se connecter'), h('div', { class: 'cpt-deux' },
        carte(h('h2', {}, 'Je suis un élève'), formulaire([champ('Pseudo', { type: 'text', name: 'pseudo', autocomplete: 'username', maxlength: 20 }), champ('Code secret', { ...codeCh, type: 'password' }, '4 chiffres, choisis avec ton parent.')], 'Jouer', async d => { await api('connexion_enfant', d); await entrer(`#/${(await api('etat')).qui.niveau}`); })),
        carte(h('h2', {}, 'Je suis un parent'), formulaire([champ('Adresse e-mail', email), champ('Mot de passe', ancienMdp)], 'Se connecter', async d => { await api('connexion', d); await entrer('#/famille'); }),
          h('p', {}, h('a', { href: '#/oubli' }, 'Mot de passe oublié'))) ),
      h('p', { class: 'cpt-suite' }, 'Pas encore de compte ? ', h('a', { class: 'btn small', href: '#/inscription' }, 'Créer un compte gratuit')));
    },
    inscription(app) {
      const c = carte(h('h1', {}, 'Créer un compte gratuit'),
        h('p', {}, 'C’est un parent qui crée le compte. Il ajoute ensuite un profil par enfant, avec un pseudo.'),
        h('ul', { class: 'cpt-plus' }, h('li', {}, 'Tous les chapitres et tous les escape games'), h('li', {}, 'Les scores gardés sur tous les appareils'), h('li', {}, 'Une page pour suivre la progression')),
        formulaire([champ('Adresse e-mail du parent', email), champ('Mot de passe', nouveauMdp(), 'Au moins 10 caractères.'),
          coche('parent', 'Je suis le parent ou le responsable légal des enfants que j’inscris.'),
          coche('accord', 'J’ai lu la ', h('a', { href: '#/confidentialite', target: '_blank' }, 'page sur les données'), ', je l’ai expliquée à mon enfant, et nous acceptons que ses scores soient enregistrés.')],
        'Créer le compte', async d => { await api('inscription', d); c.replaceChildren(h('h1', {}, 'Vérifie tes e-mails'), h('p', {}, 'Un message vient de partir à ', h('b', {}, d.email), '. Ouvre le lien qu’il contient pour activer le compte.'), h('p', {}, 'Rien reçu ? Regarde dans les courriers indésirables, puis recommence dans quelques minutes.')); }),
        h('p', {}, 'Déjà inscrit ? ', h('a', { href: '#/connexion' }, 'Se connecter')));
      app.append(c);
    },
    confirmer(app, jeton) { app.append(carte(h('h1', {}, 'Activer le compte'), h('p', {}, 'Tape le mot de passe choisi à l’inscription pour terminer.'), formulaire([champ('Mot de passe', ancienMdp)], 'Activer', async d => { await api('confirmer', { ...d, jeton }); await entrer('#/famille'); }), h('p', {}, h('a', { href: '#/oubli' }, 'Mot de passe oublié')))); },
    oubli(app) { const c = carte(h('h1', {}, 'Mot de passe oublié'), formulaire([champ('Adresse e-mail du parent', email)], 'Recevoir un lien', async d => { await api('oubli', d); c.replaceChildren(h('h1', {}, 'Vérifie tes e-mails'), h('p', {}, 'Si un compte existe avec cette adresse, un lien valable 1 heure vient de partir.')); })); app.append(c); },
    email(app, jeton) { app.append(carte(h('h1', {}, 'Nouvelle adresse e-mail'), h('p', {}, 'Tape ton mot de passe pour confirmer le changement.'), formulaire([champ('Mot de passe', ancienMdp)], 'Confirmer', async d => { await api('confirmer_email', { ...d, jeton }); await entrer('#/famille'); }))); },
    motdepasse(app, jeton) { app.append(carte(h('h1', {}, 'Nouveau mot de passe'), formulaire([champ('Nouveau mot de passe', nouveauMdp(), 'Au moins 10 caractères.')], 'Enregistrer', async d => { await api('motdepasse', { ...d, jeton }); aller('#/connexion'); }))); },

    progression(app) {
      const e = enfant(); if (!e) return aller('#/connexion');
      app.append(h('h1', {}, 'Ma progression'), progression(e.scores, e.niveau),
        h('p', { class: 'cpt-suite' }, h('a', { class: 'btn', href: `#/${e.niveau}` }, 'Continuer à jouer'), h('button', { class: 'btn ghost', onclick: deconnecter }, 'Se déconnecter')));
    },
    async famille(app) {
      if (!parent()) return aller('#/connexion');
      const d = await api('famille'); if (!app.isConnected || !location.hash.startsWith('#/famille')) return;
      const recharger = () => aller('#/famille');
      const ajouter = () => demander('Ajouter un enfant', 'Invente un pseudo : pas de vrai nom.', [
        champ('Pseudo', { type: 'text', name: 'pseudo', maxlength: 20, value: S.randomPseudo(), autocomplete: 'off' }, 'Entre 3 et 20 lettres ou chiffres, sans espace.'), champ('Classe', { name: 'niveau', options: niveaux(), value: '6e' }), champ('Code secret', codeCh, '4 chiffres, faciles à retenir pour ton enfant. Évite 1234 ou 0000.')], 'Ajouter', async x => { await api('enfant_creer', x); recharger(); });
      app.replaceChildren(h('div', { class: 'cpt-tete' }, h('h1', {}, 'Ma famille'), h('button', { class: 'btn', onclick: ajouter }, 'Ajouter un enfant')),
        ...(d.enfants.length ? d.enfants.map(f => carte(
          h('div', { class: 'cpt-tete' }, h('h2', {}, `${f.pseudo} · ${(niveaux().find(n => n[0] === f.niveau) || [0, f.niveau])[1]}`),
            h('button', { class: 'btn small', onclick: async () => { await api('jouer_comme', { enfant: f.id }); entrer(`#/${f.niveau}`); } }, 'Jouer avec ce profil')),
          progression(f.scores, f.niveau),
          h('div', { class: 'cpt-actions' },
            h('button', { class: 'btn ghost small', onclick: () => demander(`Modifier ${f.pseudo}`, '', [champ('Pseudo', { type: 'text', name: 'pseudo', maxlength: 20, value: f.pseudo, autocomplete: 'off' }), champ('Classe', { name: 'niveau', options: niveaux(), value: f.niveau })], 'Enregistrer', async x => { await api('enfant_modifier', { ...x, enfant: f.id }); recharger(); }) }, 'Modifier'),
            h('button', { class: 'btn ghost small', onclick: () => demander(`Nouveau code pour ${f.pseudo}`, '', [champ('Code secret', codeCh, '4 chiffres.')], 'Enregistrer', async x => { await api('enfant_modifier', { ...x, enfant: f.id }); }) }, 'Changer le code'),
            h('button', { class: 'btn ghost small', onclick: () => demander(`Supprimer ${f.pseudo} ?`, 'Ses scores seront effacés pour toujours.', [], 'Supprimer', async () => { await api('enfant_supprimer', { enfant: f.id }); recharger(); }) }, 'Supprimer'))))
          : [carte(h('h2', {}, 'Ajoute le premier profil'), h('p', {}, 'Ton enfant se connectera avec son pseudo et un code secret à 4 chiffres, sans e-mail.'), h('button', { class: 'btn', onclick: ajouter }, 'Ajouter un enfant'))]),
        carte(h('h2', {}, 'Mon compte'), h('p', {}, d.email, ' · accès gratuit'.replace('gratuit', d.acces === 'abonne' ? 'abonné' : 'gratuit'), d.acces_fin ? ` jusqu’au ${new Date(d.acces_fin).toLocaleDateString('fr-FR')}` : ''),
          h('div', { class: 'cpt-actions' },
            h('button', { class: 'btn ghost small', onclick: () => demander('Changer le mot de passe', '', [champ('Mot de passe actuel', ancienMdp), champ('Nouveau mot de passe', nouveauMdp('nouveau'), 'Au moins 10 caractères.')], 'Enregistrer', x => api('changer_mdp', x)) }, 'Changer le mot de passe'),
            h('button', { class: 'btn ghost small', onclick: () => demander('Changer l’adresse e-mail', 'Un lien partira à la nouvelle adresse. L’ancienne reste valable jusqu’à la confirmation.', [champ('Nouvelle adresse e-mail', email), champ('Mot de passe', ancienMdp)], 'Envoyer le lien', async x => { await api('changer_email', x); setTimeout(() => MJ.U.modal(h('div', {}, h('h2', {}, 'Vérifie tes e-mails'), h('p', {}, 'Un message vient de partir à ', h('b', {}, x.email), '. Ouvre le lien qu’il contient.'), h('button', { class: 'btn', onclick: MJ.U.closeModal }, 'Fermer')))); }) }, 'Changer l’adresse e-mail'),
            h('button', { class: 'btn ghost small', onclick: async () => { const x = await api('mes_donnees'); const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(x.donnees, null, 2)], { type: 'application/json' })), download: 'maths-en-jeux-mes-donnees.json' }); a.click(); } }, 'Télécharger mes données'),
            h('button', { class: 'btn ghost small', onclick: () => demander('Supprimer le compte ?', 'Le compte, les profils et tous les scores seront effacés pour toujours.', [champ('Mot de passe', ancienMdp)], 'Tout supprimer', async x => { await api('supprimer_compte', x); entrer('#/'); }) }, 'Supprimer le compte'),
            h('button', { class: 'btn ghost small', onclick: deconnecter }, 'Se déconnecter'))));
    },
    reserve(app, ...id) { verrou(app, id.join('/')); },

    confidentialite(app) {
      const P = (...t) => h('p', {}, ...t);
      app.append(h('article', { class: 'cpt-carte cpt-texte' }, h('h1', {}, 'Tes données, en clair'),
        h('h2', {}, 'Pour les enfants'), P('Le site retient ton pseudo, ta classe et tes scores pour te montrer tes progrès. Seuls toi et ton parent les voyez dans vos pages. La personne qui s’occupe du site peut voir ton pseudo, jamais ton vrai nom. Tu peux demander à ton parent de tout effacer quand tu veux.'),
        h('h2', {}, 'Ce qui est enregistré'), h('ul', {}, h('li', {}, 'Pour le parent : adresse e-mail (chiffrée), mot de passe chiffré, dates d’inscription et de dernière visite, accord donné.'), h('li', {}, 'Pour l’enfant : pseudo, classe, code secret chiffré, records, étoiles, nombre de parties et date de la dernière partie.')),
        P('Le site ne demande ni nom, ni date de naissance, ni photo, ni adresse e-mail d’enfant. Il n’y a ni publicité, ni traceur, ni revente de données.'),
        h('h2', {}, 'Pourquoi'), P('Pour faire fonctionner le compte et suivre la progression. L’enregistrement des scores repose sur l’accord du parent et de l’enfant, qu’ils peuvent retirer à tout moment en supprimant le profil ou le compte.'),
        h('h2', {}, 'Combien de temps'), P('Un compte jamais activé est effacé après 7 jours. Un compte inutilisé pendant 12 mois est effacé, après un e-mail envoyé un mois avant. Les copies de sauvegarde sont effacées après 14 jours environ.'),
        h('h2', {}, 'Cookie et adresse Internet'), P('Un seul cookie garde la connexion ouverte. L’adresse Internet sert, sous forme brouillée, à bloquer les essais répétés de mot de passe ; elle est effacée en 30 jours au plus.'),
        h('h2', {}, 'Qui s’en occupe'), P('Responsable : [à compléter : nom et adresse de contact]. Hébergeur : [à compléter].'),
        h('h2', {}, 'Tes droits'), P('Dans « Ma famille », le parent peut voir, corriger, télécharger et effacer les données. Pour une question ou une réclamation, écris au responsable, ou adresse-toi à la ', h('a', { href: 'https://www.cnil.fr', target: '_blank', rel: 'noopener' }, 'CNIL'), '.')));
    },
    mentions(app) {
      app.append(h('article', { class: 'cpt-carte cpt-texte' }, h('h1', {}, 'Mentions légales'), h('p', {}, 'Éditeur et directeur de la publication : [à compléter].'), h('p', {}, 'Contact : [à compléter].'), h('p', {}, 'Hébergeur : [à compléter : nom, adresse, téléphone].'), h('p', {}, 'Images et sons : ', h('a', { href: '#/credits' }, 'page des crédits'), '.')));
    }
  };
  async function deconnecter() { partir(); await api('deconnexion'); entrer('#/'); }

  /* ---------- Progression ---------- */
  function progression(scores, niveau) {
    const box = h('div', { class: 'cpt-prog' }), choix = h('div', { class: 'cpt-onglets', role: 'group', 'aria-label': 'Classe' });
    const joue = n => Object.keys(scores).some(k => k.startsWith(n + '/') || k.startsWith(`escape/${n}-`));
    const liste = MJ.DATA.niveaux.filter(n => n.ouvert && (n.id === niveau || joue(n.id)));
    const date = d => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    const etoiles = n => h('span', { class: 'cpt-etoiles', role: 'img', 'aria-label': `${n} étoile${n > 1 ? 's' : ''} sur 3` }, '★'.repeat(n) + '☆'.repeat(3 - n));
    /* Note sur 5 : moyenne des étoiles (1 à 3) des activités déjà faites, mini-jeux et application du cours à égalité */
    const moyenne = l => { const e = l.map(s => s.e).filter(Boolean); return e.length ? Math.round(e.reduce((a, b) => a + b, 0) / e.length * 50 / 3) / 10 : null; };
    const note = m => m === null ? h('span', { class: 'cpt-note' }) : h('span', { class: 'cpt-note' }, h('span', { class: 'cpt-note-etoiles', style: `--n:${m * 20}%`, 'aria-hidden': 'true' }, '★★★★★'), h('b', {}, m.toLocaleString('fr-FR', { minimumFractionDigits: 1 })), h('small', {}, h('span', { class: 'cpt-lu' }, ' sur 5'), h('span', { 'aria-hidden': 'true' }, '/5')));
    function montrer(n) {
      choix.replaceChildren(...(liste.length > 1 ? liste.map(x => h('button', { class: 'btn ghost small', 'aria-pressed': String(x === n), onclick: () => montrer(x) }, x.nom)) : []));
      const tous = Object.entries(scores).filter(([k]) => k.startsWith(n.id + '/') || k.startsWith(`escape/${n.id}-`));
      const ch = n.chapitres.filter(c => c.games).map(c => {
        const jeux = c.games.filter(g => g.groupe !== 'off'), faits = jeux.filter(g => scores[`${n.id}/${c.id}/${g.id}`]);
        return { c, jeux, faits, s: g => scores[`${n.id}/${c.id}/${g.id}`] };
      });
      const esc = (n.escapes || []).map(x => ({ x, s: scores['escape/' + x.url.split('/')[1]] })).filter(x => x.s);
      const detail = ch.filter(x => x.faits.length).map(x => h('details', { class: 'cpt-chap' },
        h('summary', {}, h('span', { class: 'cpt-chap-nom' }, `${x.c.num}. ${x.c.titre}`), note(moyenne(x.faits.map(x.s))), h('span', { class: 'cpt-jauge', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(100 * x.faits.length / x.jeux.length)}%` })), h('span', { class: 'cpt-compte' }, `${x.faits.length} / ${x.jeux.length} activités`)),
        h('div', { class: 'cpt-scroll' }, h('table', {}, h('thead', {}, h('tr', {}, ['Activité', 'Étoiles', 'Record', 'Parties', 'Dernière'].map(t => h('th', {}, t)))),
          h('tbody', {}, x.faits.map(g => { const s = x.s(g); return h('tr', {}, h('td', {}, h('a', { href: `#/${n.id}/${x.c.id}/${g.id}` }, g.nom)), h('td', {}, s.e ? etoiles(s.e) : ''), h('td', {}, String(s.r)), h('td', {}, String(s.n)), h('td', {}, s.d ? date(s.d) : '')); }))))));
      const revoir = ch.flatMap(x => x.faits.filter(g => x.s(g).e === 1).map(g => h('li', {}, h('a', { href: `#/${n.id}/${x.c.id}/${g.id}` }, g.nom), ` (${x.c.titre})`)));
      const nb = tous.reduce((t, [, s]) => t + s.n, 0);
      const faites = ch.flatMap(x => x.faits.map(x.s)), globale = moyenne(faites);
      box.replaceChildren(
        ...(globale === null ? [] : [h('div', { class: 'cpt-globale' }, h('h3', {}, 'Note globale'), note(globale), h('p', {}, `Moyenne des mini-jeux et de l’application du cours, sur ${faites.length} activité${faites.length > 1 ? 's' : ''} déjà faite${faites.length > 1 ? 's' : ''}.`))]),
        h('dl', { class: 'cpt-chiffres' }, ...[['Parties jouées', nb], ['Étoiles gagnées', tous.reduce((t, [, s]) => t + (s.e || 0), 0)], ['Chapitres commencés', `${ch.filter(x => x.faits.length).length} / ${ch.length}`], ['Dernière partie', tous.length ? date(tous.map(([, s]) => s.d).sort().pop()) : 'Aucune']].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, String(b))))),
        ...(nb ? [] : [h('p', {}, 'Aucune partie pour le moment. Les scores s’afficheront ici.')]),
        ...(revoir.length ? [h('h3', {}, 'À retravailler'), h('ul', {}, revoir.slice(0, 5))] : []),
        ...(detail.length ? [h('h3', {}, 'Par chapitre'), ...detail] : []),
        ...(esc.length ? [h('h3', {}, 'Escape games réussis'), h('ul', {}, esc.map(({ x, s }) => h('li', {}, x.titre, ' ', s.e ? etoiles(s.e) : '')))] : []));
    }
    montrer(liste.find(n => n.id === niveau) || liste[0]);
    return h('div', {}, choix, box);
  }

  /* ---------- Chapitres réservés ---------- */
  function verrou(app, id) {
    document.body.dataset.theme = 'accueil';
    if (panne) return app.append(message('Impossible de charger cette page', 'Le serveur ne répond pas. Vérifie ta connexion, puis réessaie.', h('button', { class: 'btn', onclick: async () => { await rafraichir(); redessiner(); } }, 'Réessayer')));
    if (etat.qui && !etat.complet) return app.append(message('Accès terminé', 'L’accès complet de ce compte est terminé. Les chapitres en libre accès restent ouverts.', h('a', { class: 'btn', href: '#/' }, 'Retour à l’accueil')));
    const niveau = id.startsWith('escape/') ? id.slice(7).split('-')[0] : id.split('/')[0];
    const n = MJ.DATA.niveau(niveau), c = n && n.chapitres.find(x => `${n.id}/${x.id}` === id), e = n && (n.escapes || []).find(x => x.url.startsWith(id + '/'));
    const l = etat.libre.find(x => x.startsWith(niveau + '/'));
    app.append(h('section', { class: 'cpt-carte cpt-verrou' }, h('div', { class: 'cpt-cadenas', 'aria-hidden': 'true' }, '🔒'), h('h1', {}, c ? c.titre : e ? e.titre : 'Page réservée'),
      h('p', {}, 'Cette page s’ouvre avec un compte gratuit. Demande à un parent de le créer : il suffit d’une adresse e-mail.'),
      h('p', { class: 'cpt-suite' }, h('a', { class: 'btn', href: '#/inscription' }, 'Créer un compte gratuit'), h('a', { class: 'btn ghost', href: '#/connexion' }, 'Se connecter')),
      l ? h('p', {}, 'Sans compte, tu peux déjà jouer au ', h('a', { href: `#/${l}` }, `chapitre ${parseInt(l.split('/ch')[1], 10)} de ${n.nom}`), '.') : null));
  }
  function charger(id) {
    return new Promise((ok, non) => { const s = h('script', { src: 'contenu.php?c=' + encodeURIComponent(id) }); s.onload = ok; s.onerror = () => { s.remove(); non(new Error()); }; document.head.append(s); });
  }

  /* avant() renvoie true si la page est prise en charge ici */
  function avant(parts, app) {
    const [p, ...r] = parts;
    if (pages[p]) {
      document.body.dataset.theme = 'accueil'; $('#crumbs').replaceChildren(h('a', { href: '/' }, 'Accueil'));
      if (!etat) { app.append(h('p', {}, 'Chargement…')); return true; }
      Promise.resolve(pages[p](app, ...r)).catch(e => app.append(message('Oups', e.message, h('button', { class: 'btn', onclick: async () => { await rafraichir(); redessiner(); } }, 'Réessayer'))));
      return true;
    }
    const id = `${p}/${r[0]}`, c = parts.length >= 2 && MJ.DATA.chapitre(p, r[0]);
    if (!c || !c.games || charges.has(id)) return false;
    if (!etat) { app.append(h('p', {}, 'Chargement…')); return true; }
    if (!ouvert(id)) { $('#crumbs').replaceChildren(h('a', { href: `#/${p}` }, 'Retour aux chapitres')); verrou(app, id); return true; }
    app.append(h('p', {}, 'Chargement du chapitre…'));
    const ici = location.hash;
    charger(id).then(() => { charges.add(id); if (location.hash === ici) redessiner(); }, async () => { await rafraichir(); if (location.hash !== ici) return; app.innerHTML = ''; if (ouvert(id)) panne = true; verrou(app, id); });
    return true;
  }
  /* apres() : cadenas sur les cartes des chapitres et des escape games */
  function apres(parts, app) {
    if (!etat || etat.complet || parts.length < 1) return;
    app.querySelectorAll('a.chap-card[href], .escape-fiche a[href*="escape/"]').forEach(a => {
      const m = a.getAttribute('href').match(/^#\/([^/]+\/ch\d+)$/), x = a.getAttribute('href').match(/^(escape\/[^/]+)\//);
      const id = m ? m[1] : x && x[1]; if (!id || ouvert(id)) return;
      if (a.classList.contains('chap-card')) { a.classList.add('cpt-ferme'); a.querySelector('.meta').textContent = '🔒 Compte gratuit'; }
      else { a.href = '#/reserve/' + id; if (a.classList.contains('btn')) a.textContent = '🔒 Compte gratuit'; }
    });
  }
  MJ.Comptes = { avant, apres, api };
  rafraichir().then(redessiner);
})(window.MJ);
