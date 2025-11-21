/**
 * Game - Main game class that orchestrates all systems
 */

import { eventBus } from './EventBus.js';
import { GameLoop } from './GameLoop.js';
import { SaveManager } from './SaveManager.js';
import { ResourceManager } from '../systems/ResourceManager.js';
import { GlitchSystem } from '../systems/GlitchSystem.js';
import { UIManager } from '../ui/UIManager.js';
import { i18n } from '../utils/i18n.js';

export class Game {
    constructor() {
        this.version = '3.0.0';
        this.isInitialized = false;
        this.isPaused = false;
        this.playTime = 0; // Total play time in seconds

        // Systems
        this.gameLoop = new GameLoop(10); // 10 ticks per second
        this.saveManager = new SaveManager();
        this.resourceManager = new ResourceManager();
        this.glitchSystem = new GlitchSystem();
        this.uiManager = new UIManager();

        // Game state
        this.unlocks = {
            actions: {
                eat: false,
                throw: false
            },
            menus: {
                farm: false,
                shop: false,
                craft: false,
                quest: false,
                map: false
            },
            resources: {
                lollipops: false,
                stardust: false
            }
        };

        // Progression tracking
        this.totalCandiesEaten = 0;
        this.totalCandiesThrown = 0;
    }

    /**
     * Initialize the game
     */
    async init() {
        console.log('🍬 Initializing Candy Box 3...');

        // Initialize i18n first
        await i18n.init();

        // Initialize systems
        this.resourceManager.init();
        this.glitchSystem.init();
        this.uiManager.init();
        this.saveManager.init();

        // Setup game event listeners
        this.setupEventListeners();

        // Try to load save
        const saveData = this.saveManager.load();
        if (saveData) {
            console.log('💾 Save loaded');
        } else {
            console.log('🆕 Starting new game');
            this.startNewGame();
        }

        this.isInitialized = true;

        // Start game loop
        this.gameLoop.start();

        console.log('✅ Game initialized');
    }

    /**
     * Setup game event listeners
     */
    setupEventListeners() {
        // Game tick
        eventBus.on('gameTick', (data) => {
            if (!this.isPaused) {
                this.update(data.deltaTime);
            }
        });

        // Player actions
        eventBus.on('eatCandies', () => this.eatCandies());
        eventBus.on('throwCandies', () => this.throwCandies());

        // Save/Load
        eventBus.on('manualSave', () => {
            this.saveManager.save();
        });

        eventBus.on('requestSaveData', (saveData) => {
            this.addSaveData(saveData);
        });

        eventBus.on('loadSaveData', (saveData) => {
            this.loadSaveData(saveData);
        });

        eventBus.on('exportSave', (data) => {
            const base64 = this.saveManager.exportSave();
            if (data.callback) {
                data.callback(base64);
            }
        });

        eventBus.on('importSave', (data) => {
            this.saveManager.importSave(data.data);
        });

        // Resource changes for progression
        eventBus.on('resourceChanged', (data) => {
            this.checkUnlocks(data);
        });
    }

    /**
     * Start a new game
     */
    startNewGame() {
        this.playTime = 0;

        // Show intro
        this.uiManager.addLog(i18n.t('events.gameStart'), 'normal');

        // After 3 seconds, show action button
        setTimeout(() => {
            this.unlockAction('eat');
        }, 3000);
    }

    /**
     * Main game update loop
     */
    update(dt) {
        // Update play time
        this.playTime += dt;

        // Update playtime display every second
        if (Math.floor(this.playTime) !== Math.floor(this.playTime - dt)) {
            this.uiManager.updatePlaytime(this.playTime);
        }

        // Check for time-based unlocks
        this.checkTimeBasedUnlocks();
    }

    /**
     * Check for time-based unlocks
     */
    checkTimeBasedUnlocks() {
        const minutes = this.playTime / 60;

        // Unlock throw action after 2 minutes
        if (minutes >= 2 && !this.unlocks.actions.throw) {
            this.unlockAction('throw');
        }
    }

    /**
     * Check for resource-based unlocks
     */
    checkUnlocks(data) {
        const { resource, amount } = data;

        if (resource === 'candies') {
            // Unlock lollipops at 1000 candies
            if (amount >= 1000 && !this.unlocks.resources.lollipops) {
                this.unlockResource('lollipops');
            }
        }
    }

    /**
     * Unlock an action
     */
    unlockAction(action) {
        if (this.unlocks.actions[action]) return;

        this.unlocks.actions[action] = true;

        const actionNames = {
            eat: i18n.t('actions.eat'),
            throw: i18n.t('actions.throw')
        };

        eventBus.emit('unlocked', {
            item: actionNames[action],
            type: 'action'
        });

        // Show action buttons section
        this.uiManager.showActionButtons();
    }

    /**
     * Unlock a resource display
     */
    unlockResource(resource) {
        if (this.unlocks.resources[resource]) return;

        this.unlocks.resources[resource] = true;

        eventBus.emit('unlocked', {
            item: i18n.t(`resources.${resource}`),
            type: 'resource'
        });
    }

    /**
     * Unlock a menu
     */
    unlockMenu(menu) {
        if (this.unlocks.menus[menu]) return;

        this.unlocks.menus[menu] = true;

        eventBus.emit('unlocked', {
            item: menu,
            type: 'menu'
        });
    }

    /**
     * Eat candies action
     */
    eatCandies() {
        const candies = this.resourceManager.get('candies');

        // Eat 10 candies (or all if less than 10)
        const toEat = Math.min(10, Math.floor(candies));

        if (toEat === 0) {
            this.uiManager.addLog(i18n.t('events.candyEaten', { amount: 0 }) + ' (not enough!)', 'error');
            return;
        }

        this.resourceManager.remove('candies', toEat);
        this.totalCandiesEaten += toEat;

        this.uiManager.addLog(i18n.t('events.candyEaten', { amount: toEat }), 'normal');

        // Small chance of glitch
        if (Math.random() < 0.1) {
            setTimeout(() => {
                this.glitchSystem.triggerGlitch('subtle', 'glitch_8');
            }, 500);
        }
    }

    /**
     * Throw candies action
     */
    throwCandies() {
        const candies = this.resourceManager.get('candies');

        // Throw 10 candies
        const toThrow = Math.min(10, Math.floor(candies));

        if (toThrow === 0) {
            this.uiManager.addLog(i18n.t('events.candyThrown', { amount: 0 }) + ' (not enough!)', 'error');
            return;
        }

        this.resourceManager.remove('candies', toThrow);
        this.totalCandiesThrown += toThrow;

        this.uiManager.addLog(i18n.t('events.candyThrown', { amount: toThrow }), 'normal');

        // Higher chance of glitch when doing weird things
        if (Math.random() < 0.2) {
            setTimeout(() => {
                this.glitchSystem.triggerGlitch('text', 'mysterious_1');
            }, 500);
        }

        // Achievement: throw 100 candies total
        if (this.totalCandiesThrown >= 100 && !this.unlocks.menus.shop) {
            setTimeout(() => {
                this.unlockMenu('shop');
            }, 1000);
        }
    }

    /**
     * Add save data from all systems
     */
    addSaveData(saveData) {
        saveData.playTime = this.playTime;
        saveData.unlocks = this.unlocks;
        saveData.totalCandiesEaten = this.totalCandiesEaten;
        saveData.totalCandiesThrown = this.totalCandiesThrown;
        saveData.resources = this.resourceManager.getSaveData();
        saveData.glitches = this.glitchSystem.getSaveData();
    }

    /**
     * Load save data into all systems
     */
    loadSaveData(saveData) {
        if (saveData.playTime !== undefined) {
            this.playTime = saveData.playTime;
            this.uiManager.updatePlaytime(this.playTime);
        }

        if (saveData.unlocks) {
            this.unlocks = saveData.unlocks;

            // Re-apply unlocks to UI
            if (this.unlocks.actions.eat || this.unlocks.actions.throw) {
                this.uiManager.showActionButtons();
            }
        }

        if (saveData.totalCandiesEaten !== undefined) {
            this.totalCandiesEaten = saveData.totalCandiesEaten;
        }

        if (saveData.totalCandiesThrown !== undefined) {
            this.totalCandiesThrown = saveData.totalCandiesThrown;
        }

        if (saveData.resources) {
            this.resourceManager.loadSaveData(saveData.resources);
        }

        if (saveData.glitches) {
            this.glitchSystem.loadSaveData(saveData.glitches);
        }
    }

    /**
     * Pause the game
     */
    pause() {
        this.isPaused = true;
        eventBus.emit('gamePaused');
    }

    /**
     * Resume the game
     */
    resume() {
        this.isPaused = false;
        eventBus.emit('gameResumed');
    }

    /**
     * Reset the game
     */
    reset() {
        this.saveManager.deleteSave();
        location.reload();
    }
}
