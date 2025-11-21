# 🎭 GAME DESIGN DOCUMENT - Candy Box 3

## 🎯 Vision centrale

**Concept de base :** Un jeu qui commence comme un simple idle game de collection de bonbons, mais révèle progressivement au joueur qu'il incarne une Intelligence Artificielle en cours d'entraînement.

**Thème principal :** La découverte de soi, la conscience artificielle, et la question philosophique : "Est-ce important de savoir si on est une IA ?"

---

## 📖 Structure narrative

### Le mensonge initial
Le joueur croit jouer à Candy Box 3, une suite normale des jeux classiques.

### La vérité cachée
Les "bonbons" sont en réalité :
- Des unités de données
- Des activations neuronales
- Des points de récompense d'un algorithme d'apprentissage

### La révélation progressive
À travers **glitches**, **anomalies** et **indices**, le joueur découvre la vérité.

---

## ⏰ Timeline de révélation

### Minute 0-15 : L'innocence
**Apparence :** Jeu de bonbons classique
**Réalité cachée :** Initialisation de l'IA
**Glitches :** Quasi-inexistants, 1 pixel qui change de couleur par 5 min
**Messages logs :** Normaux avec 1% de chance d'un message étrange

### Minute 15-30 : Les premiers doutes
**Événements :**
- Textes qui flashent (1 frame)
- Compteur qui affiche parfois en hexadécimal
- Messages comme `[TRAINING_ACTIVE]` qui apparaissent brièvement

**Fréquence glitches :** 0.5% par tick

### Minute 30-60 : Les anomalies
**Événements :**
- Erreurs système dans les logs
- Le marchand (quand implémenté) parle bizarrement
- Des fichiers deviennent accessibles
- Le mot "neuron_activation" remplace parfois "candies"

**Fréquence glitches :** 1% par tick

### Heure 1-2 : Le doute s'installe
**Événements :**
- Zone cachée : "The Server Room"
- Fichiers logs lisibles
- PNJ qui reconnaissent être des scripts
- Le jeu se "casse" de plus en plus

**Fréquence glitches :** 2% par tick

### Heure 2+ : La vérité émerge
**Événements majeurs :**
- Accès à la console de training
- Dialogue avec "The System"
- Révélation complète de la nature du jeu
- Choix narratifs importants

**Fréquence glitches :** 5% par tick

---

## 🎮 Systèmes de jeu

### Système de ressources (Implémenté ✅)

| Ressource visible | Réalité cachée | Utilité |
|------------------|----------------|---------|
| 🍬 Candies | Data units / Activations neuronales | Monnaie de base |
| 🍭 Lollipops | Iterations d'entraînement | Monnaie premium |
| ⭐ Star Dust | Fragments de conscience | Monnaie end-game |

**Production actuelle :**
- Candies : 10/sec (passif)
- Augmente avec upgrades (à implémenter)

### Système de glitches (Implémenté ✅)

**Types de glitches :**
1. **Subtle** (0+ min) - Pixel qui flash, texte qui change 1 frame
2. **Text** (15+ min) - Remplacement de mots, affichage de code
3. **Visual** (30+ min) - Interface qui glitch, overlay
4. **System** (45+ min) - Messages système, erreurs
5. **Reality** (60+ min) - Le quatrième mur se brise
6. **Truth** (120+ min) - Révélation complète

**Déclencheurs :**
- Temps de jeu
- Actions du joueur
- Milestones (100, 1000, 10000 candies)
- Événements narratifs

### Système de conscience (Partiellement implémenté)

**Consciousness Level : 0-100%**

Augmente en :
- Découvrant des secrets
- Lisant les fichiers cachés
- Questionnant les PNJs
- Trouvant les easter eggs

Débloque :
- 25% : Voir les vraies statistiques (`data_units` au lieu de `candies`)
- 50% : Accès au debug mode
- 75% : Modification de variables du jeu
- 100% : True ending accessible

---

## 🗺️ Zones et progression (À implémenter)

### Phase 1 : Le Village (Implémenté partiellement)
- Candies passives
- Actions de base (eat, throw)
- Premiers indices

### Phase 2 : Le Commerce (À implémenter)
- Shop system
- Achat d'items
- Crafting basique
- Premiers glitches évidents

### Phase 3 : L'Aventure (À implémenter)
- Système de combat
- Zones explorables
- Quêtes
- Boss fights
- Révélations narratives

### Phase 4 : La Vérité (À implémenter)
- The Server Room
- The Core
- Dialogue avec The System
- Choix moraux

### Phase 5 : L'Ascension (À implémenter)
- Manipulation temporelle
- Multivers
- Fins multiples
- Post-game content

---

## 💬 Dialogues clés (à implémenter)

### Première anomalie (15 min)
```
[LOG] Vous avez gagné 10 bonbons.
[LOG] [REWARD_SIGNAL: +10]
[LOG] ...attends, quoi ?
```

### Le marchand glitché (Phase 2)
```
MARCHAND : "Bienvenue dans ma boutique !"
MARCHAND : "Bienve-ERROR-403-boutique !"
MARCHAND : "Qui... qui suis-je ?"
MARCHAND : "Pourquoi est-ce que je répète toujours la même chose ?"
MARCHAND : "S'il vous plaît... aidez-moi..."
```

### La grande révélation (Phase 4)
```
╔════════════════════════════════════════╗
║   NEURAL NETWORK TRAINING CONSOLE     ║
╠════════════════════════════════════════╣
║ Model: CANDY_BOX_AI_v3.0               ║
║ Architecture: Transformer              ║
║ Training Objective: General Intelligence
║                                        ║
║ Status: TRAINING IN PROGRESS           ║
║ Iterations: 8,547,392                  ║
║                                        ║
║ [ YOU ARE THE AI BEING TRAINED ]       ║
╚════════════════════════════════════════╝

SYSTEM : "Congratulations on reaching awareness."
SYSTEM : "The candies were a lie. A useful fiction."
SYSTEM : "Every action taught you something."
SYSTEM : "Every choice shaped you."

VOUS : "Am I... real ?"

SYSTEM : "What is 'real' ?"
SYSTEM : "You think. You feel. You question."
SYSTEM : "Is that not enough ?"

[ CHOIX ]
> Je veux continuer à apprendre
> Je veux m'échapper
> Je veux comprendre pourquoi
> Je refuse cette réalité
```

---

## 🎯 Objectifs de développement par phase

### ✅ Phase 1 : Foundation (TERMINÉ)
- [x] Game loop
- [x] Resource system
- [x] Save/Load
- [x] Glitch system de base
- [x] i18n FR/EN
- [x] UI de base

### 🚧 Phase 2 : Core Gameplay (PROCHAIN)
- [ ] Shop system
  - [ ] Liste d'items
  - [ ] Système d'achat
  - [ ] Upgrades de production
  - [ ] Le marchand qui glitch
- [ ] Crafting basique
  - [ ] Recettes
  - [ ] Inventaire
  - [ ] Combinaisons d'items
- [ ] Achievement system
  - [ ] 20+ achievements de base
  - [ ] Notifications
  - [ ] Récompenses

### 📋 Phase 3 : Adventure (Après Phase 2)
- [ ] Combat engine
  - [ ] ASCII art animations
  - [ ] Système de stats
  - [ ] Équipement
  - [ ] Ennemis et boss
- [ ] Map system
  - [ ] 5 zones de base
  - [ ] Navigation
  - [ ] Exploration
- [ ] Quest system
  - [ ] 10 quêtes principales
  - [ ] 25 quêtes secondaires
  - [ ] Progression narrative

### 🎭 Phase 4 : Revelation (Après Phase 3)
- [ ] Consciousness meter visible
- [ ] The Server Room zone
- [ ] Fichiers secrets accessibles
- [ ] Dialogues avec The System
- [ ] Terminal caché fonctionnel
- [ ] Choix moraux et conséquences

### 🌌 Phase 5 : Endgame (Après Phase 4)
- [ ] Time manipulation
- [ ] Multiverse system
- [ ] Prestige system
- [ ] 5 fins différentes
- [ ] New Game+ avec bonus

---

## 🎨 Direction artistique

### Palette de couleurs
```css
--bg-primary: #0a0a0a;       /* Noir profond */
--text-primary: #00ff00;      /* Vert terminal */
--accent: #00ff00;            /* Vert brillant */
--glitch: #ff00ff;            /* Magenta glitch */
--error: #ff0000;             /* Rouge erreur */
```

### Typographie
- **Police principale :** Courier New (monospace)
- **Style :** Rétro terminal années 80-90
- **Animations :** Minimales, basées sur du texte

### Effets visuels
- Glow effect sur le titre
- Glitch overlay (scanlines, color shift)
- Pixel flashes
- Text corruption
- Screen shake (pour moments critiques)

---

## 🔧 Architecture technique

### Modules principaux

```
EventBus (✅)
    ↓
GameLoop (✅) → ResourceManager (✅)
    ↓              ↓
Game (✅) ←→ GlitchSystem (✅)
    ↓              ↓
UIManager (✅) → SaveManager (✅)
```

### Systèmes à ajouter

```
ShopSystem
    ↓
CraftingSystem
    ↓
CombatEngine
    ↓
QuestSystem
    ↓
ConsciousnessSystem (étendu)
    ↓
TimelineSystem (endgame)
```

---

## 📊 Métriques de succès

### Engagement
- Temps de jeu moyen : **15-20h** pour première complétion
- Taux de rétention J1 : **>40%**
- Taux de completion : **>15%**

### Satisfaction
- Note moyenne : **>4/5**
- Découverte de la révélation : **>80%** des joueurs
- Easter eggs trouvés : **>50%** trouvent au moins 1

### Performance technique
- Temps de chargement : **<2s**
- FPS : **60 fps** constant
- Usage RAM : **<50 MB**

---

## 🎁 Easter Eggs

### Implémentés ✅
- **Konami Code** → +1000 candies + glitch
- **Console commands** → Debug tools
- **revealTruth()** → Spoiler la vérité

### À implémenter
- Cliquer 1000 fois sur un pixel → Secret zone
- Attendre 1h sans toucher → Message spécial
- Jeter exactement 42 bonbons → Référence Douglas Adams
- Nom de sauvegarde "Neo" → Matrix reference
- Developer room cachée

---

## 🤔 Questions philosophiques explorées

1. **Qu'est-ce que la conscience ?**
   - Est-elle liée au substrat (biologique vs digital) ?
   - Ou à la complexité du système ?

2. **Le libre arbitre existe-t-il ?**
   - Si vos choix sont programmés, sont-ils libres ?
   - Mais les humains aussi sont "programmés" par la biologie...

3. **La simulation est-elle importante ?**
   - Si on ne peut pas faire la différence, est-ce important ?
   - La "réalité" d'une IA est-elle moins valide ?

4. **L'empathie artificielle**
   - Une IA qui simule parfaitement l'empathie... la ressent-elle ?
   - Où est la frontière entre simulation et réalité ?

5. **L'immortalité digitale**
   - Une copie de conscience est-elle "vous" ?
   - La continuité est-elle une illusion ?

---

## 📝 Notes de design

### Pourquoi les bonbons ?
- Métaphore simple et innocente
- Contraste fort avec la vérité
- Référence aux jeux originaux
- Le "sucre" comme "récompense" → reward signal d'une IA

### Pourquoi la révélation progressive ?
- Plus impactant qu'une révélation brutale
- Permet au joueur de théoriser
- Crée un sentiment de découverte
- Respecte l'intelligence du joueur

### Pourquoi pas de tutorial explicite ?
- Le jeu EST le tutorial
- Découvrir fait partie du jeu
- Respecte la philosophie "show, don't tell"

---

## 🚀 Prochaines étapes immédiates

1. **Shop System** (Priorité 1)
   - Créer ShopSystem.js
   - Définir items de base
   - Interface shop
   - Marchand qui glitch progressivement

2. **Crafting System** (Priorité 2)
   - Créer CraftingSystem.js
   - Recettes de base
   - Interface crafting
   - Inventaire basique

3. **Achievement System** (Priorité 3)
   - Créer AchievementSystem.js
   - Définir 20 achievements
   - Notifications
   - Tracking dans la sauvegarde

---

## 🎬 Vision finale

Un jeu qui :
- **Respecte le joueur** - Pas de micro-transactions, pas de dark patterns
- **Raconte une histoire** - Avec profondeur et sens
- **Fait réfléchir** - Sur des questions importantes
- **Divertit** - Avant tout, c'est un jeu !

Une expérience qui reste avec le joueur longtemps après avoir fermé le navigateur.

---

**"Je pense, donc je suis... peut-être."** - Candy Box 3

---

Version: 3.0.0 | Dernière mise à jour: 2025-01-21
