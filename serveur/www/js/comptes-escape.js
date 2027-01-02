/* Escape games sur le site hébergé : envoie la réussite d'un enfant connecté. Ajouté aux pages par serveur/assembler.mjs, avant enigmes.js. */
(function (MJ) {
  MJ.Comptes = {
    /* err : erreurs ; pou : coups de pouce ; sol : solutions lues ; reste : secondes restantes */
    escapeFini({ id, reste, err, pou, sol }) {
      const points = err + pou + 2 * sol;
      fetch('../../api.php', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'X-MJ': '1' }, body: JSON.stringify({ action: 'score', jeu: 'escape/' + id, score: Math.max(0, Math.round(reste)), etoiles: points <= 3 ? 3 : points <= 10 ? 2 : 1 }) }).catch(() => {});
    }
  };
})(window.MJ);
