/* Page d'administration. Tout le contrôle se fait sur le serveur (prive/admin.php). */
(function () {
  const $ = s => document.querySelector(s), app = $('#app'), nav = $('#nav'), dlg = $('#dialogue');
  const h = (tag, a = {}, ...c) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(a || {})) { if (v == null || v === false) continue; if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v); } c.flat().forEach(x => x != null && x !== false && n.append(x)); return n; };
  const nb = n => Number(n).toLocaleString('fr-FR'), jour = d => (d ? new Date(d.slice(0, 10) + 'T12:00').toLocaleDateString('fr-FR') : 'jamais');
  const heure = d => new Date(d.replace(' ', 'T') + 'Z').toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
  async function api(action, d = {}) {
    let r; try { r = await fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-MJ': '1' }, body: JSON.stringify({ action, ...d }) }); } catch { throw new Error('Pas de connexion. Réessaie.'); }
    const x = await r.json().catch(() => ({ erreur: 'Réponse illisible du serveur.' }));
    if (!r.ok || !x.ok) { const e = new Error(x.erreur || 'Erreur'); e.code = r.status; throw e; }
    return x;
  }
  const champ = (t, a) => h('label', { class: 'champ' }, t, h('input', { required: true, ...a }));
  function form(champs, bouton, action, danger) {
    const err = h('p', { class: 'erreur', role: 'alert' }), b = h('button', { class: 'bouton' + (danger ? ' danger' : '') }, bouton), f = h('form', {}, ...champs, err, b);
    f.addEventListener('submit', async ev => { ev.preventDefault(); err.textContent = ''; b.disabled = true; try { await action(Object.fromEntries(new FormData(f))); } catch (e) { err.textContent = e.message; } finally { b.disabled = false; } });
    return f;
  }
  function demander(titre, texte, champs, bouton, action, danger) {
    dlg.replaceChildren(h('h2', {}, titre), texte ? h('p', {}, texte) : '', form(champs, bouton, async d => { await action(d); dlg.close(); }, danger), h('p', {}, h('button', { class: 'bouton clair petit', onclick: () => dlg.close() }, 'Annuler')));
    dlg.showModal();
  }
  const mail = { type: 'email', name: 'email', autocomplete: 'username' }, mdp = { type: 'password', name: 'mdp', autocomplete: 'current-password' };
  const code = { name: 'code', inputmode: 'numeric', pattern: '[0-9]{6}', maxlength: 6, autocomplete: 'one-time-code', title: '6 chiffres' };

  function connexion() {
    nav.replaceChildren();
    app.replaceChildren(h('section', { class: 'bloc etroit' }, h('h1', {}, 'Administration'), form([champ('Adresse e-mail', mail), champ('Mot de passe', mdp), champ('Code à 6 chiffres de l’application', code)], 'Se connecter', async d => { await api('connexion', d); afficher(); })));
  }
  function installer() {
    nav.replaceChildren(); let cle = '';
    const b = h('section', { class: 'bloc etroit' }, h('h1', {}, 'Première installation'), form([champ('Clé d’installation (dans config.php)', { name: 'cle', type: 'password', autocomplete: 'off' }), champ('Adresse e-mail', mail), champ('Mot de passe (au moins 10 caractères)', { ...mdp, minlength: 10, autocomplete: 'new-password' })], 'Continuer', async d => {
      const r = await api('installer', d); cle = d.cle;
      const qr = qrcode(0, 'M'); qr.addData(r.adresse); qr.make();
      b.replaceChildren(h('h1', {}, 'Double vérification'), h('p', {}, 'Scanne ce code avec une application comme Google Authenticator, 2FAS ou Aegis.'), h('img', { class: 'qr', src: qr.createDataURL(6, 12), alt: 'Code QR de la double vérification' }), h('p', {}, 'Ou recopie cette clé : ', h('code', { id: 'secret' }, r.secret)), h('p', {}, 'Garde une copie de la clé en lieu sûr : elle sert si tu changes de téléphone.'),
        form([champ('Code affiché par l’application', code)], 'Terminer', async x => { await api('installer_fin', { ...x, cle }); afficher(); }));
    }));
    app.replaceChildren(b);
  }

  const pages = {
    tableau: ['Tableau de bord', async () => {
      const [t, l] = await Promise.all([api('tableau'), api('libre')]);
      const noms = {}; l.niveaux.forEach(n => [...n.chapitres, ...n.escapes].forEach(c => { noms[c.id] = `${n.nom} · ${c.titre}`; }));
      const jours = Array.from({ length: 30 }, (_, i) => new Date(Date.now() - (29 - i) * 864e5).toISOString().slice(0, 10)), max = Math.max(1, ...jours.map(j => t.jours[j] || 0));
      const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('class', 'jours'); svg.setAttribute('viewBox', '0 0 300 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `Parties par jour sur 30 jours, ${nb(max)} au maximum`);
      jours.forEach((j, i) => { const v = t.jours[j] || 0, r = document.createElementNS(ns, 'rect'), H = v ? Math.max(3, 98 * v / max) : 1.5; for (const [k, x] of Object.entries({ x: i * 10 + 1, y: 100 - H, width: 8, height: H })) r.setAttribute(k, x); if (!v) r.setAttribute('class', 'vide'); const ti = document.createElementNS(ns, 'title'); ti.textContent = `${jour(j)} : ${nb(v)}`; r.append(ti); svg.append(r); });
      const table = (titre, sous, lignes, cols) => h('section', { class: 'bloc' }, h('h2', {}, titre), h('p', {}, sous), lignes.length ? h('div', { class: 'defile' }, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Chapitre'), cols.map(c => h('th', { class: 'n' }, c[0])))), h('tbody', {}, lignes.map(c => h('tr', {}, h('td', {}, noms[c.id] || c.id), cols.map(k => h('td', { class: 'n' }, k[1](c)))))))) : h('p', {}, 'Pas encore assez de parties.'));
      const joues = [...t.chapitres].sort((a, b) => b.parties - a.parties).slice(0, 8), taux = c => c.difficiles / c.notees, durs = t.chapitres.filter(c => c.notees >= 10).sort((a, b) => taux(b) - taux(a)).slice(0, 8);
      return [h('dl', { class: 'chiffres' }, [['Familles inscrites', t.familles], ['En attente de confirmation', t.attente], ['Profils enfants', t.enfants], ['Enfants actifs (7 jours)', t.actifs], ['Parties enregistrées', t.parties]].map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, nb(b))))),
        h('section', { class: 'bloc' }, h('h2', {}, 'Parties par jour'), svg, h('div', { class: 'axe' }, h('span', {}, jour(jours[0])), h('span', {}, `Maximum : ${nb(max)}`), h('span', {}, 'Aujourd’hui'))),
        h('div', { class: 'deux' }, table('Chapitres les plus joués', 'Sur les 30 derniers jours, enfants connectés.', joues, [['Parties', c => nb(c.parties)]]),
          table('Chapitres les plus difficiles', 'Part des parties finies avec une seule étoile, à partir de 10 parties.', durs, [['1 étoile', c => Math.round(100 * taux(c)) + ' %'], ['Parties', c => nb(c.notees)]])),
        h('section', { class: 'bloc' }, h('h2', {}, 'Dernières actions'), h('table', {}, h('tbody', {}, t.journal.map(j => h('tr', {}, h('td', {}, heure(j.quand)), h('td', {}, j.quoi))))))];
    }],
    comptes: ['Comptes', async () => {
      let cherche = '', page = 0; const zone = h('div');
      async function charger() {
        const r = await api('comptes', { cherche, page }), agir = async (a, d) => { await api(a, d); await charger(); };
        zone.replaceChildren(h('p', {}, `${nb(r.total)} compte${r.total > 1 ? 's' : ''}`), h('div', { class: 'bloc defile' }, h('table', {}, h('thead', {}, h('tr', {}, ['Parent', 'Enfants', 'Dernière visite', 'Accès', 'Actions'].map(x => h('th', {}, x)))), h('tbody', {}, r.comptes.map(p => h('tr', {},
          h('td', { class: 'mail' }, p.email, h('small', {}, `Inscrit le ${jour(p.cree_le)}`), !p.confirme_le ? h('small', { class: 'erreur' }, 'E-mail non confirmé') : null, p.suspendu ? h('small', { class: 'erreur' }, 'Suspendu') : null),
          h('td', {}, p.enfants.length ? p.enfants.map(e => h('div', {}, `${e.pseudo} (${e.niveau})`)) : 'Aucun'), h('td', {}, jour(p.vu_le)),
          h('td', {}, p.acces === 'abonne' ? 'Abonné' : 'Gratuit', h('small', {}, p.acces_fin ? `Jusqu’au ${jour(p.acces_fin)}` : 'Sans limite')),
          h('td', {}, h('div', { class: 'rangee' },
            !p.confirme_le ? h('button', { class: 'bouton clair petit', onclick: () => demander('Renvoyer l’e-mail ?', p.email, [], 'Renvoyer', () => agir('renvoyer', { id: p.id })) }, 'Renvoyer l’e-mail') : null,
            h('button', { class: 'bouton clair petit', onclick: () => demander('Type d’accès', p.email, [h('label', { class: 'champ' }, 'Accès', h('select', { name: 'acces' }, [['gratuit', 'Gratuit'], ['abonne', 'Abonné']].map(([v, t]) => h('option', { value: v, selected: v === p.acces }, t)))), champ('Date de fin (vide : sans limite)', { type: 'date', name: 'fin', required: false, value: p.acces_fin || '' })], 'Enregistrer', d => agir('acces', { ...d, id: p.id })) }, 'Accès'),
            h('button', { class: 'bouton clair petit', onclick: () => demander(p.suspendu ? 'Réactiver ce compte ?' : 'Suspendre ce compte ?', p.suspendu ? p.email : `${p.email} : la famille ne pourra plus se connecter. Les scores sont gardés.`, [], p.suspendu ? 'Réactiver' : 'Suspendre', () => agir('suspendre', { id: p.id, suspendu: !p.suspendu })) }, p.suspendu ? 'Réactiver' : 'Suspendre'),
            h('button', { class: 'bouton danger petit', onclick: () => demander('Supprimer ce compte ?', `${p.email} : le compte, les profils et les scores seront effacés pour toujours.`, [champ('Tape SUPPRIMER pour confirmer', { name: 'ok', pattern: 'SUPPRIMER', autocomplete: 'off' })], 'Supprimer', () => agir('supprimer', { id: p.id }), true) }, 'Supprimer')))))))),
          h('div', { class: 'rangee' }, page ? h('button', { class: 'bouton clair', onclick: () => { page--; charger(); } }, 'Précédents') : null, (page + 1) * 25 < r.total ? h('button', { class: 'bouton clair', onclick: () => { page++; charger(); } }, 'Suivants') : null));
      }
      const champR = h('input', { type: 'search', 'aria-label': 'Chercher un parent ou un pseudo', placeholder: 'Adresse e-mail ou pseudo' }), f = h('form', { class: 'recherche' }, champR, h('button', { class: 'bouton' }, 'Chercher'));
      f.addEventListener('submit', e => { e.preventDefault(); cherche = champR.value; page = 0; charger(); });
      await charger(); return [f, zone];
    }],
    libre: ['Libre accès', async () => {
      const r = await api('libre'), ok = h('span', { role: 'status' }), cases = [];
      const ligne = c => { const i = h('input', { type: 'checkbox', checked: r.libre.includes(c.id), onchange: () => { ok.textContent = 'Modifications non enregistrées'; ok.className = ''; } }); cases.push([c.id, i]); return h('label', {}, i, h('span', {}, c.titre)); };
      return [h('p', {}, 'Coche ce qui est jouable sans compte. Tout le reste demande un compte gratuit.'), h('div', { class: 'libre' }, r.niveaux.map(n => h('section', { class: 'bloc' }, h('h2', {}, n.nom), h('h3', {}, 'Chapitres'), n.chapitres.map(ligne), n.escapes.length ? [h('h3', {}, 'Escape games'), n.escapes.map(ligne)] : null))),
        h('div', { class: 'barre' }, h('button', { class: 'bouton', onclick: async () => { try { await api('libre_regler', { libre: cases.filter(c => c[1].checked).map(c => c[0]) }); ok.textContent = 'Enregistré'; ok.className = 'ok'; } catch (e) { ok.textContent = e.message; ok.className = 'erreur'; } } }, 'Enregistrer'), ok)];
    }],
    annonce: ['Annonce', async () => {
      const r = await api('annonce'), ok = h('p', { class: 'ok', role: 'status' }), t = h('textarea', { name: 'annonce', rows: 3, maxlength: 300 }); t.value = r.annonce;
      return [h('section', { class: 'bloc' }, h('p', {}, 'Ce message s’affiche en haut du site pour tout le monde. Laisse vide pour ne rien afficher.'), form([h('label', { class: 'champ' }, 'Message (300 caractères au plus)', t)], 'Enregistrer', async d => { ok.textContent = ''; await api('annonce_regler', d); ok.textContent = d.annonce.trim() ? 'Annonce affichée sur le site' : 'Annonce retirée'; }), ok)];
    }],
    sauvegarde: ['Sauvegarde', async () => [h('section', { class: 'bloc' }, h('p', {}, 'Télécharge une copie des comptes et des scores. Le fichier est chiffré : sans ta clé, personne ne peut le lire, toi non plus. Efface les anciennes copies.'),
      h('p', {}, h('a', { href: 'ouvrir-sauvegarde.html' }, 'Tester ma clé ou ouvrir une sauvegarde')),
      form([champ('Ton mot de passe', mdp)], 'Télécharger la copie', async d => { const r = await api('sauvegarde', d), o = Uint8Array.from(atob(r.fichier), c => c.charCodeAt(0)), a = h('a', { href: URL.createObjectURL(new Blob([o], { type: 'application/octet-stream' })), download: r.nom }); a.click(); }))]]
  };
  async function afficher() {
    const id = pages[location.hash.slice(1)] ? location.hash.slice(1) : 'tableau';
    try {
      const d = await api('debut'); if (d.installer) return installer();
      const contenu = await pages[id][1]();
      nav.replaceChildren(...Object.entries(pages).map(([k, [t]]) => h('a', { href: '#' + k, 'aria-current': k === id ? 'page' : null }, t)), h('button', { onclick: async () => { await api('deconnexion'); connexion(); } }, 'Se déconnecter'));
      app.replaceChildren(h('h1', {}, pages[id][0]), ...contenu);
    } catch (e) { if (e.code === 401) connexion(); else app.replaceChildren(h('p', { class: 'erreur' }, e.message), h('button', { class: 'bouton', onclick: afficher }, 'Réessayer')); }
  }
  window.addEventListener('hashchange', afficher);
  afficher();
})();
