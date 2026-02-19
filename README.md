# CollabWrite - Éditeur Collaboratif Professionnel

Une application d'édition en temps réel haute performance avec simulation réseau avancée.

## 🚀 Installation

1. Clonez le projet
2. `npm install`
3. `npm run dev`

## 🛠️ Stack Technique

- **Frontend**: React 19 + TypeScript
- **Style**: Tailwind CSS v4 + Dark Mode
- **State**: Zustand (Gestion d'historique Undo/Redo)
- **Simulations**: Hooks personnalisés pour la latence, perte de paquets et multi-utilisateurs.
- **Tests**: Vitest pour la logique du Store.

## 🎥 Script Vidéo de Présentation (3-4 min)

### Introduction (0:00 - 0:45)

- Saluez l'audience. Présentez **CollabWrite**.
- Montrez l'interface épurée (Header, Sidebars, Editor).
- **Action**: Changez le nom du document et montrez le changement de thème (Dark Mode).

### Feature 1: Collaboration Simulée (0:45 - 1:30)

- Expliquez que 3 bots (Alice, Bob, Charlie) travaillent avec vous.
- Montrez les curseurs colorés qui bougent et les messages dans le chat à droite.
- **Highlight**: "Admirez la fluidité des micro-animations sans aucun freeze de l'UI."

### Feature 2: Robustesse Réseau (1:30 - 2:30)

- Pointez le pied de page (Footer). Montrez la latence qui fluctue.
- Expliquez la gestion des pertes de paquets (1% simulé) avec les notifications (Toasts).
- Testez le **Undo/Redo** : "Même avec du lag, notre historique reste consistant."

### Feature 3: Performance & Code (2:30 - 3:30)

- Parlez de la memoization (React.memo sur les curseurs et les lignes).
- Montrez rapidement le store Zustand si possible ou parlez de l'architecture par domaines.
- Mentionnez les tests unitaires via Vitest.

### Conclusion (3:30 - 4:00)

- Résumez : Scalable, Premium, Prêt pour une intégration WebSocket réelle.
- Appel à l'action / Remerciements.

## 💡 Conseils UX

- **Zéro délai local**: La frappe est toujours instantanée localement, la synchro est asynchrone (Updates optimistes).
- **Feedback visuel**: Toujours utiliser les icônes de statut Wifi pour rassurer l'utilisateur sur sa connexion.
