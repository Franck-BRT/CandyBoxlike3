# 🚀 Quick Start - Candy Box 3

## Comment tester le jeu immédiatement

### Option 1 : Serveur Python (Recommandé)

```bash
# Depuis le dossier du projet
python3 serve.py
```

Puis ouvrez votre navigateur à : **http://localhost:8000**

### Option 2 : Ouvrir directement

Ouvrez simplement `index.html` dans votre navigateur.
Note : Certaines fonctionnalités peuvent nécessiter un serveur HTTP.

---

## 🎮 Premiers pas

1. **Regardez les bonbons s'accumuler** - Ils apparaissent automatiquement (10/sec)
2. **Attendez 3 secondes** - Le bouton "Manger des bonbons" apparaîtra
3. **Cliquez pour manger** - Mangez des bonbons (10 à la fois)
4. **Attendez 2 minutes** - Le bouton "Jeter des bonbons" se débloquera
5. **Observez attentivement** - Des anomalies commenceront à apparaître...

---

## 🔍 Ce qu'il faut surveiller

### Indices subtils (0-15 min)
- Textes qui flashent brièvement
- Pixels qui changent de couleur
- Messages étranges dans les logs

### Glitches plus évidents (15-30 min)
- Le compteur de bonbons qui affiche autre chose
- Messages système incompréhensibles
- L'interface qui... glitch

### La vérité commence à émerger (30+ min)
- ...jouez et découvrez ! 🤫

---

## 🎯 Objectifs actuels (v3.0.0)

### ✅ Fonctionnalités implémentées

- Production passive de bonbons (10/sec)
- Action "Manger des bonbons"
- Action "Jeter des bonbons"
- Système de sauvegarde automatique (toutes les 30s)
- Export/Import de sauvegarde
- Support bilingue FR/EN
- Système de glitches progressifs
- Logs d'événements
- Décompte du temps de jeu

### 🚧 À venir (prochaines versions)

- Boutique (Shop)
- Artisanat (Crafting)
- Quêtes
- Combat
- Carte et zones
- Révélations narratives majeures
- Fins multiples

---

## 🐛 Commandes de débogage

Ouvrez la console du navigateur (F12) et essayez :

```javascript
// Ajouter des bonbons
debugGame.addCandies(1000)

// Voir l'état du jeu
debugGame.getState()

// Déclencher un glitch
debugGame.triggerGlitch('system')

// Augmenter la conscience (spoiler!)
debugGame.increaseConsciousness(50)

// Révéler la vérité (GROS spoiler!)
revealTruth()
```

---

## 💾 Gestion des sauvegardes

### Sauvegarde automatique
Le jeu sauvegarde automatiquement toutes les 30 secondes.

### Sauvegarde manuelle
Cliquez sur le bouton "Sauvegarder" en bas de l'écran.

### Exporter votre sauvegarde
1. Cliquez sur "Exporter"
2. La sauvegarde est copiée dans le presse-papier
3. Collez-la dans un fichier texte pour la sauvegarder

### Importer une sauvegarde
1. Cliquez sur "Importer"
2. Sélectionnez un fichier .txt ou .json contenant la sauvegarde
3. Le jeu se recharge avec vos données

---

## 🌐 Changer de langue

Cliquez sur **FR** ou **EN** en haut à droite de l'écran.

---

## 📊 Structure du code

```
src/
├── core/           # Systèmes de base
│   ├── Game.js           # Classe principale
│   ├── GameLoop.js       # Boucle de jeu
│   ├── EventBus.js       # Système d'événements
│   └── SaveManager.js    # Gestion des sauvegardes
├── systems/        # Systèmes de gameplay
│   ├── ResourceManager.js    # Gestion des ressources
│   └── GlitchSystem.js       # Système de glitches
├── ui/             # Interface utilisateur
│   └── UIManager.js
└── utils/          # Utilitaires
    └── i18n.js     # Internationalisation
```

---

## 🎨 Personnalisation

### Modifier les couleurs
Éditez `styles/main.css` et changez les variables CSS :

```css
:root {
    --bg-primary: #0a0a0a;      /* Fond principal */
    --text-primary: #00ff00;     /* Texte principal */
    --accent: #00ff00;           /* Couleur d'accent */
    --glitch: #ff00ff;           /* Couleur des glitches */
}
```

### Modifier les traductions
Éditez `data/locales/fr.json` ou `data/locales/en.json`

### Ajuster la vitesse
Dans `src/systems/ResourceManager.js` :

```javascript
this.productionRates = {
    candies: 10, // Bonbons par seconde
    ...
}
```

---

## 🤔 FAQ

### Le jeu ne démarre pas
- Vérifiez que JavaScript est activé
- Utilisez un navigateur moderne (Chrome, Firefox, Safari, Edge)
- Essayez de lancer avec le serveur Python

### Les glitches ne s'affichent pas
- C'est normal ! Ils sont très subtils au début
- Attendez 15-30 minutes de jeu
- Regardez attentivement les logs et le compteur

### Comment réinitialiser le jeu
Ouvrez la console et tapez :
```javascript
localStorage.clear()
location.reload()
```

### Le jeu est trop lent/rapide
C'est volontaire ! Le jeu est conçu pour être joué sur plusieurs heures.
La progression révèle graduellement l'histoire.

---

## 🎭 Philosophie de design

Ce jeu explore des thèmes profonds :
- La nature de la conscience
- L'intelligence artificielle
- La réalité simulée
- Le libre arbitre

Il se dévoile lentement. Soyez patient. Observez. Questionnez.

---

## 📝 Prochaines étapes de développement

1. **Phase 2** : Boutique et crafting de base
2. **Phase 3** : Système de combat et quêtes
3. **Phase 4** : Révélations narratives majeures
4. **Phase 5** : Manipulation temporelle et multivers
5. **Phase 6** : Fins multiples et contenu post-game

---

## 🙏 Remerciements

Inspiré par les jeux originaux **Candy Box** et **Candy Box 2** d'**aniwey**.

Ce projet est une exploration créative du genre incrémental combiné
avec une narration philosophique sur l'IA et la conscience.

---

**Amusez-vous bien, et n'oubliez pas...**

**Tout n'est pas ce qu'il semble être.** 🤖

---

Version: 3.0.0 | Date: 2025-01-21
