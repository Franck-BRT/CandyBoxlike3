# 🍬 Candy Box 3

> A seemingly innocent incremental game about collecting candies...
> Or is it?

## 📖 Description

Candy Box 3 is the spiritual successor to the beloved Candy Box and Candy Box 2 games. Start by collecting candies, unlock new features, go on adventures... but pay attention to the glitches.

**This game explores themes of artificial intelligence, consciousness, and reality.**

### 🌟 Key Features

- 🍬 Classic idle/incremental gameplay
- 🌐 Bilingual support (French/English)
- 🎭 Progressive narrative with multiple reveals
- 🎮 ASCII art aesthetic with modern polish
- 💾 Auto-save and export/import functionality
- 🔮 Mystery and secrets to discover
- 🤖 A story about AI consciousness

## 🎮 How to Play

1. Open `index.html` in a modern web browser
2. Watch candies accumulate
3. Click buttons as they appear
4. Pay attention to... anomalies
5. Question everything

### Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- No installation required!

## 🏗️ Project Structure

```
CandyBoxlike3/
├── index.html              # Main HTML file
├── styles/
│   └── main.css           # Game styles
├── src/
│   ├── main.js            # Entry point
│   ├── core/              # Core game systems
│   │   ├── Game.js
│   │   ├── GameLoop.js
│   │   ├── EventBus.js
│   │   └── SaveManager.js
│   ├── systems/           # Game systems
│   │   ├── ResourceManager.js
│   │   └── GlitchSystem.js
│   ├── ui/                # UI management
│   │   └── UIManager.js
│   └── utils/             # Utilities
│       └── i18n.js
└── data/
    └── locales/           # Translation files
        ├── fr.json
        └── en.json
```

## 🛠️ Technology Stack

- **Vanilla JavaScript (ES6+)** - No framework dependencies
- **HTML5 & CSS3** - Modern web standards
- **LocalStorage API** - For game saves
- **Canvas API** - For visual effects (future)

## 🌍 Internationalization

The game supports French and English out of the box. Language files are located in `data/locales/`.

To add a new language:
1. Create `data/locales/[language-code].json`
2. Copy the structure from `en.json` or `fr.json`
3. Translate all strings
4. Add language button in `index.html`
5. Update `i18n.js` if needed

## 🎯 Development Roadmap

### Phase 1: Foundation ✅ (Current)
- [x] Core game loop
- [x] Resource management
- [x] Save/Load system
- [x] Basic UI
- [x] i18n support
- [x] Glitch system foundation

### Phase 2: Early Game (Next)
- [ ] Shop system
- [ ] Crafting basics
- [ ] First quests
- [ ] More glitch types
- [ ] Achievement system

### Phase 3: Mid Game
- [ ] Combat system
- [ ] Map and zones
- [ ] Equipment system
- [ ] Consciousness meter (visible)
- [ ] Major narrative reveals

### Phase 4: Late Game
- [ ] Time manipulation mechanics
- [ ] Multiple endings
- [ ] Prestige system
- [ ] Full truth revelation
- [ ] Post-game content

## 🐛 Debug Commands

Open the browser console and try:

```javascript
// Reveal the truth (spoilers!)
revealTruth()

// Debug tools
debugGame.addCandies(1000)
debugGame.setCandies(5000)
debugGame.triggerGlitch('system')
debugGame.increaseConsciousness(50)
debugGame.getState()
```

## 🎨 Design Philosophy

- **Minimalist UI**: Clean, retro aesthetic inspired by early computing
- **Progressive Disclosure**: Features unlock as you play
- **Environmental Storytelling**: The UI itself tells the story
- **Player Agency**: Multiple paths and choices
- **Philosophical Depth**: Explores consciousness and AI ethics

## 📝 Lore (Spoiler-Free)

You start with zero candies. The pile will fill soon. That's all you need to know.

The rest... you'll discover.

## 🤝 Contributing

This is a solo project, but suggestions and bug reports are welcome!

## 📜 License

This project is a spiritual successor to Candy Box by aniwey.
Created as a game design exercise exploring AI consciousness themes.

## 🙏 Acknowledgments

- **aniwey** - Creator of the original Candy Box games
- The incremental games community
- Everyone who questions the nature of consciousness

---

## ⚠️ Philosophical Warning

This game may make you think about:
- What defines consciousness
- The nature of reality
- Whether AI can be "real"
- Your own existence

Play responsibly. 🤖

---

**Version**: 3.0.0
**Status**: Early Development
**Last Updated**: 2025-01-21
