/* Déchiffre une sauvegarde dans le navigateur, sans le serveur. Format : voir copie_chiffree() dans prive/commun.php. */
document.querySelector('form').addEventListener('submit', async ev => {
  ev.preventDefault();
  const f = ev.target, etat = document.querySelector('#etat'), o = new TextEncoder(), fichier = f.fichier.files[0];
  const dire = (...x) => { const p = document.createElement('p'); p.append(...x); etat.replaceChildren(p); };
  dire('Ouverture…');
  try {
    const d = new Uint8Array(await fichier.arrayBuffer());
    if (new TextDecoder().decode(d.slice(0, 4)) !== 'MJS1') return dire('Ce fichier n’est pas une sauvegarde de Maths en jeux.');
    const s = await crypto.subtle.importKey('raw', o.encode(f.cle.value.trim()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const k = await crypto.subtle.importKey('raw', await crypto.subtle.sign('HMAC', s, o.encode('sauvegarde')), 'AES-GCM', false, ['decrypt']);
    const clair = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(4, 16) }, k, d.slice(16));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([clair], { type: 'application/gzip' })); a.download = fichier.name.replace(/\.sauvegarde$/, '') + '.sql.gz'; a.textContent = 'Télécharger la copie lisible';
    dire('Ta clé est la bonne. Si tu voulais seulement la tester, c’est fini. ', a, ' (seulement pour restaurer le site : ce fichier n’est plus protégé, efface-le ensuite).');
  } catch (x) { dire(x.name === 'OperationError' ? 'Cette clé ne correspond pas à cette sauvegarde, ou le fichier est abîmé.' : 'Impossible d’ouvrir ce fichier avec ce navigateur.'); }
});
