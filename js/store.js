/* Pseudo anonyme et scores, enregistrés uniquement dans le navigateur (localStorage).
   Rien n'est envoyé sur Internet : aucune donnée personnelle ne quitte l'appareil. */
(function (MJ) {
  const { h, pick, rand, modal, closeModal } = MJ.U;
  const KEY_PSEUDO = 'mj.pseudo';
  const keyScores = p => 'mj.scores.' + p;

  const ANIMAUX = ['Loutre', 'Lynx', 'Panda', 'Faucon', 'Koala', 'Renard', 'Dauphin', 'Tigre', 'Hibou', 'Castor', 'Gecko', 'Orque', 'Yak', 'Zèbre', 'Lama', 'Morse'];
  const QUALITES = ['Rapide', 'Malin', 'Rusé', 'Brave', 'Agile', 'Futé', 'Cosmique', 'Zen', 'Turbo', 'Royal', 'Furtif', 'Joyeux'];

  /* Stockage sûr : si le navigateur bloque localStorage, on garde les données en mémoire */
  const mem = {};
  const LS = {
    get: k => { try { return localStorage.getItem(k); } catch { return mem[k] ?? null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { mem[k] = v; } }
  };

  const S = {};
  S.randomPseudo = () => `${pick(ANIMAUX)}${pick(QUALITES)}${rand(10, 99)}`;
  S.pseudo = () => LS.get(KEY_PSEUDO) || '';
  S.setPseudo = p => { LS.set(KEY_PSEUDO, p); S.onChange && S.onChange(); };

  S.scores = () => { try { return JSON.parse(LS.get(keyScores(S.pseudo())) || '{}'); } catch { return {}; } };
  S.best = id => S.scores()[id] ?? null;
  /* Enregistre le score s'il bat le record ; renvoie le record */
  S.record = (id, score) => {
    const all = S.scores();
    if (all[id] == null || score > all[id]) all[id] = score;
    LS.set(keyScores(S.pseudo()), JSON.stringify(all));
    return all[id];
  };

  /* Fenêtre de choix du pseudo */
  S.ask = function (onDone) {
    let current = S.pseudo() || S.randomPseudo();
    const input = h('input', { type: 'text', maxlength: 20, value: current, 'aria-label': 'Pseudo', autocomplete: 'off' });
    const err = h('p', { class: 'note', style: 'color:var(--bad);min-height:1.2em' });
    const save = () => {
      const v = input.value.trim().replace(/\s+/g, '');
      if (!/^[\p{L}\p{N}_-]{3,20}$/u.test(v)) { err.textContent = 'Entre 3 et 20 lettres ou chiffres, sans espace.'; return; }
      S.setPseudo(v); closeModal(); onDone && onDone(v);
    };
    input.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
    modal(h('div', {},
      h('h2', {}, 'Choisis ton pseudo'),
      h('p', {}, 'Invente un nom de joueur. ', h('strong', {}, 'Ne mets pas ton vrai nom'), ' : ton professeur sait déjà qui se cache derrière.'),
      input, err,
      h('div', { class: 'row' },
        h('button', { class: 'btn ghost small', onclick: () => { input.value = S.randomPseudo(); } }, '🎲 Au hasard'),
        h('button', { class: 'btn', onclick: save }, "C'est parti !")
      ),
      h('p', { class: 'note' }, 'Tes scores sont gardés seulement sur cet appareil.')
    ), { closable: !!S.pseudo() });
    setTimeout(() => input.select(), 50);
  };

  MJ.Store = S;
})(window.MJ);
