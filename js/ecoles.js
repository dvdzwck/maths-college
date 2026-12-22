/* Choix de l'école au-dessus des niveaux : Primaire, Collège, puis Lycée quand il aura du contenu.
   Un niveau indique son école avec « ecole » dans le catalogue ; sans indication, c'est le collège (niveaux de js/data.js).
   Seules les écoles qui ont un niveau ouvert s'affichent. S'il n'y en a qu'une, le choix disparaît.
   Le dernier choix est retenu dans le navigateur.
   MJ.Ecoles.bloc(carte) renvoie le choix de l'école et les niveaux ; carte(niveau) dessine la carte d'un niveau. */
(function (MJ) {
  const { h } = MJ.U, CLE = 'mj.ecole';
  const LISTE = [
    { id: 'primaire', nom: 'Primaire' },
    { id: 'college', nom: 'Collège' },
    { id: 'lycee', nom: 'Lycée' }
  ];
  const niveaux = id => MJ.DATA.niveaux.filter(n => (n.ecole || 'college') === id);
  const ouvertes = () => LISTE.filter(e => niveaux(e.id).some(n => n.ouvert));
  const lire = () => { try { return localStorage.getItem(CLE); } catch { return null; } };
  const retenir = id => { try { localStorage.setItem(CLE, id); } catch { /* stockage bloqué : le choix ne sera pas retenu */ } };

  function bloc(carte) {
    const ecoles = ouvertes(), grille = h('div', { class: 'levels' });
    let choisie = (ecoles.find(e => e.id === lire()) || ecoles[0]).id;
    const boutons = ecoles.map(e => h('button', { class: 'ecole-btn', type: 'button', onclick: () => { choisie = e.id; retenir(e.id); montrer(); } },
      h('strong', {}, e.nom), h('span', {}, niveaux(e.id).map(n => n.nom).join(' · '))));
    const montrer = () => {
      boutons.forEach((b, i) => b.setAttribute('aria-pressed', ecoles[i].id === choisie));
      grille.innerHTML = ''; grille.append(...niveaux(choisie).map(carte));
    };
    montrer();
    return [
      ecoles.length > 1 ? h('h2', {}, 'Choisis ton école') : null,
      ecoles.length > 1 ? h('div', { class: 'ecoles', role: 'group', 'aria-label': 'École' }, boutons) : null,
      h('h2', {}, 'Choisis ta classe'), grille].filter(Boolean);
  }
  MJ.Ecoles = { bloc, ouvertes };
})(window.MJ);
