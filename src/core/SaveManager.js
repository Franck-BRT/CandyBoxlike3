/**
 * SaveManager - Handles game save/load functionality
 */

import { eventBus } from './EventBus.js';

export class SaveManager {
    constructor() {
        this.saveKey = 'candybox3_save';
        this.autoSaveInterval = 30000; // 30 seconds
        this.autoSaveTimer = null;
        this.lastSaveTime = 0;
    }

    /**
     * Initialize auto-save
     */
    init() {
        this.startAutoSave();

        // Save on page close
        window.addEventListener('beforeunload', () => {
            this.save();
        });
    }

    /**
     * Start auto-save timer
     */
    startAutoSave() {
        this.autoSaveTimer = setInterval(() => {
            this.save();
        }, this.autoSaveInterval);
    }

    /**
     * Stop auto-save timer
     */
    stopAutoSave() {
        if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer);
            this.autoSaveTimer = null;
        }
    }

    /**
     * Save the game
     * @returns {Object} Save data
     */
    save() {
        const saveData = {
            version: '3.0.0',
            timestamp: Date.now(),
            playTime: 0, // Will be set by Game
            language: localStorage.getItem('candybox3_language') || 'fr'
        };

        // Emit event to collect save data from all systems
        eventBus.emit('requestSaveData', saveData);

        // Save to localStorage
        try {
            localStorage.setItem(this.saveKey, JSON.stringify(saveData));
            this.lastSaveTime = Date.now();
            eventBus.emit('gameSaved', saveData);
            return saveData;
        } catch (error) {
            console.error('Failed to save game:', error);
            eventBus.emit('saveFailed', error);
            return null;
        }
    }

    /**
     * Load the game
     * @returns {Object|null} Save data or null if no save found
     */
    load() {
        try {
            const saveDataStr = localStorage.getItem(this.saveKey);

            if (!saveDataStr) {
                return null; // No save found
            }

            const saveData = JSON.parse(saveDataStr);

            // Validate save data
            if (!saveData.version) {
                console.warn('Invalid save data');
                return null;
            }

            // Emit event to load data into all systems
            eventBus.emit('loadSaveData', saveData);

            eventBus.emit('gameLoaded', saveData);
            return saveData;
        } catch (error) {
            console.error('Failed to load game:', error);
            eventBus.emit('loadFailed', error);
            return null;
        }
    }

    /**
     * Export save as base64 string
     * @returns {string} Base64 encoded save data
     */
    exportSave() {
        const saveData = this.save();
        if (!saveData) return null;

        try {
            const json = JSON.stringify(saveData);
            const base64 = btoa(unescape(encodeURIComponent(json)));
            return base64;
        } catch (error) {
            console.error('Failed to export save:', error);
            return null;
        }
    }

    /**
     * Import save from base64 string
     * @param {string} base64 - Base64 encoded save data
     * @returns {boolean} Success
     */
    importSave(base64) {
        try {
            const json = decodeURIComponent(escape(atob(base64)));
            const saveData = JSON.parse(json);

            // Validate
            if (!saveData.version) {
                throw new Error('Invalid save data');
            }

            // Save to localStorage
            localStorage.setItem(this.saveKey, JSON.stringify(saveData));

            // Load the imported save
            this.load();

            eventBus.emit('saveImported', saveData);
            return true;
        } catch (error) {
            console.error('Failed to import save:', error);
            eventBus.emit('importFailed', error);
            return false;
        }
    }

    /**
     * Delete save
     */
    deleteSave() {
        localStorage.removeItem(this.saveKey);
        eventBus.emit('saveDeleted');
    }

    /**
     * Check if save exists
     */
    hasSave() {
        return localStorage.getItem(this.saveKey) !== null;
    }

    /**
     * Get last save time
     */
    getLastSaveTime() {
        return this.lastSaveTime;
    }
}
