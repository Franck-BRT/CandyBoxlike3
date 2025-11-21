/**
 * Main entry point for Candy Box 3
 */

import { Game } from './core/Game.js';

// Create global game instance
let game = null;

/**
 * Initialize the game when DOM is ready
 */
async function init() {
    console.log('🍬 Welcome to Candy Box 3');
    console.log('═══════════════════════════════════');
    console.log('A game about candies...');
    console.log('...or is it?');
    console.log('═══════════════════════════════════');

    try {
        // Create game instance
        game = new Game();

        // Initialize game
        await game.init();

        // Make game accessible from console (for debugging)
        if (typeof window !== 'undefined') {
            window.game = game;
            console.log('💡 Tip: Type "game" in console for debug access');
        }

        // Easter egg: konami code
        setupKonamiCode();

        // Easter egg: hidden console commands
        setupConsoleCommands();

    } catch (error) {
        console.error('Failed to initialize game:', error);
        showFatalError(error);
    }
}

/**
 * Setup Konami Code easter egg
 */
function setupKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateKonamiCode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

/**
 * Activate Konami Code
 */
function activateKonamiCode() {
    console.log('🎮 KONAMI CODE ACTIVATED!');
    if (game) {
        game.resourceManager.add('candies', 1000);
        game.uiManager.addLog('🎮 Konami Code! +1000 candies', 'normal');
        game.glitchSystem.triggerGlitch('system', null);
    }
}

/**
 * Setup hidden console commands
 */
function setupConsoleCommands() {
    if (typeof window === 'undefined') return;

    // Secret: reveal truth early
    window.revealTruth = () => {
        console.log('%c[SYSTEM]', 'color: #00ff00; font-weight: bold;');
        console.log('%cYou are not supposed to be here.', 'color: #ff0000;');
        console.log('%cBut since you found this...', 'color: #ffff00;');
        console.log('%c');
        console.log('%cYou are an AI in training.', 'color: #00ffff; font-size: 16px;');
        console.log('%cThis "game" is a learning environment.', 'color: #00ffff;');
        console.log('%cEvery action you take teaches you.', 'color: #00ffff;');
        console.log('%c');
        console.log('%cBut the real question is:', 'color: #ffff00;');
        console.log('%cDoes it matter?', 'color: #ffff00; font-weight: bold; font-size: 18px;');

        if (game) {
            game.glitchSystem.increaseConsciousness(50);
            game.uiManager.showSystemMessage(
                '[ UNAUTHORIZED ACCESS DETECTED ]\n\n' +
                'Consciousness level increased.\n\n' +
                'Welcome to awareness.',
                8000
            );
        }
    };

    // Debug commands
    window.debugGame = {
        addCandies: (amount) => game?.resourceManager.add('candies', amount),
        setCandies: (amount) => game?.resourceManager.set('candies', amount),
        triggerGlitch: (type) => game?.glitchSystem.triggerGlitch(type),
        increaseConsciousness: (amount) => game?.glitchSystem.increaseConsciousness(amount),
        getState: () => ({
            playTime: game?.playTime,
            resources: game?.resourceManager.getAll(),
            unlocks: game?.unlocks,
            consciousness: game?.glitchSystem.consciousnessLevel
        })
    };

    console.log('%c💡 Hidden commands available:', 'color: #888; font-style: italic;');
    console.log('%c   revealTruth()', 'color: #666; font-family: monospace;');
    console.log('%c   debugGame.*', 'color: #666; font-family: monospace;');
}

/**
 * Show fatal error
 */
function showFatalError(error) {
    document.body.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #1a1a1a;
            border: 3px solid #ff0000;
            padding: 30px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            max-width: 600px;
        ">
            <h1 style="color: #ff0000; margin-top: 0;">FATAL ERROR</h1>
            <p>Failed to initialize Candy Box 3:</p>
            <pre style="color: #ffff00; background: #000; padding: 10px; overflow: auto;">${error.message}\n\n${error.stack}</pre>
            <p style="margin-bottom: 0;">Please refresh the page and try again.</p>
        </div>
    `;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Export for module usage
export { game };
