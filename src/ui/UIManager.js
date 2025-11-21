/**
 * UIManager - Handles all UI updates and interactions
 */

import { eventBus } from '../core/EventBus.js';
import { i18n } from '../utils/i18n.js';

export class UIManager {
    constructor() {
        this.elements = {};
        this.logMaxEntries = 50;
        this.logs = [];
    }

    /**
     * Initialize UI Manager
     */
    init() {
        this.cacheElements();
        this.setupEventListeners();
        this.setupGameEventListeners();
    }

    /**
     * Cache DOM elements for better performance
     */
    cacheElements() {
        this.elements = {
            // Resources
            candiesValue: document.getElementById('candies-value'),
            lollipopsValue: document.getElementById('lollipops-value'),
            stardustValue: document.getElementById('stardust-value'),
            lollipopsDisplay: document.getElementById('lollipops-display'),
            stardustDisplay: document.getElementById('stardust-display'),

            // Actions
            eatCandiesBtn: document.getElementById('eat-candies-btn'),
            throwCandiesBtn: document.getElementById('throw-candies-btn'),
            actionButtons: document.getElementById('action-buttons'),

            // Menu
            mainMenu: document.getElementById('main-menu'),

            // Content
            introText: document.getElementById('intro-text'),
            contentArea: document.getElementById('content-area'),

            // Log
            logContent: document.getElementById('log-content'),

            // Footer
            playtimeValue: document.getElementById('playtime-value'),
            saveBtn: document.getElementById('save-btn'),
            exportBtn: document.getElementById('export-btn'),
            importBtn: document.getElementById('import-btn'),
            importFileInput: document.getElementById('import-file-input'),

            // Language
            langFr: document.getElementById('lang-fr'),
            langEn: document.getElementById('lang-en'),

            // Glitch
            candiesGlitch: document.getElementById('candies-glitch')
        };
    }

    /**
     * Setup UI event listeners
     */
    setupEventListeners() {
        // Language buttons
        this.elements.langFr?.addEventListener('click', () => {
            i18n.setLanguage('fr');
            this.updateLanguageButtons('fr');
        });

        this.elements.langEn?.addEventListener('click', () => {
            i18n.setLanguage('en');
            this.updateLanguageButtons('en');
        });

        // Action buttons
        this.elements.eatCandiesBtn?.addEventListener('click', () => {
            eventBus.emit('eatCandies');
        });

        this.elements.throwCandiesBtn?.addEventListener('click', () => {
            eventBus.emit('throwCandies');
        });

        // Save/Export/Import buttons
        this.elements.saveBtn?.addEventListener('click', () => {
            eventBus.emit('manualSave');
        });

        this.elements.exportBtn?.addEventListener('click', () => {
            this.exportSave();
        });

        this.elements.importBtn?.addEventListener('click', () => {
            this.elements.importFileInput?.click();
        });

        this.elements.importFileInput?.addEventListener('change', (e) => {
            this.importSave(e.target.files[0]);
        });
    }

    /**
     * Setup game event listeners
     */
    setupGameEventListeners() {
        // Resource changes
        eventBus.on('resourceChanged', (data) => {
            this.updateResource(data.resource, data.amount);
        });

        // Unlocks
        eventBus.on('unlocked', (data) => {
            this.handleUnlock(data);
        });

        // Logs
        eventBus.on('addLog', (data) => {
            this.addLog(data.message, data.type);
        });

        // Game saved
        eventBus.on('gameSaved', () => {
            this.addLog(i18n.t('events.gameSaved'), 'normal');
        });

        // Game loaded
        eventBus.on('gameLoaded', () => {
            this.addLog(i18n.t('events.gameLoaded'), 'normal');
        });

        // Language changed
        window.addEventListener('languageChanged', () => {
            this.updateAllDisplays();
        });
    }

    /**
     * Update language buttons
     */
    updateLanguageButtons(lang) {
        this.elements.langFr?.classList.toggle('active', lang === 'fr');
        this.elements.langEn?.classList.toggle('active', lang === 'en');
    }

    /**
     * Update a resource display
     */
    updateResource(resource, amount) {
        const formattedAmount = this.formatNumber(amount);

        switch (resource) {
            case 'candies':
                if (this.elements.candiesValue) {
                    this.elements.candiesValue.textContent = formattedAmount;
                }
                break;
            case 'lollipops':
                if (this.elements.lollipopsValue) {
                    this.elements.lollipopsValue.textContent = formattedAmount;
                }
                break;
            case 'stardust':
                if (this.elements.stardustValue) {
                    this.elements.stardustValue.textContent = formattedAmount;
                }
                break;
        }
    }

    /**
     * Format a number for display
     */
    formatNumber(num) {
        if (num < 1) {
            return '0';
        }

        // Round to integer
        num = Math.floor(num);

        // Add thousand separators
        if (num >= 1000) {
            return num.toLocaleString();
        }

        return num.toString();
    }

    /**
     * Update playtime display
     */
    updatePlaytime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);

        const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        if (this.elements.playtimeValue) {
            this.elements.playtimeValue.textContent = timeStr;
        }
    }

    /**
     * Add a log entry
     */
    addLog(message, type = 'normal') {
        const entry = {
            message,
            type,
            timestamp: Date.now()
        };

        this.logs.unshift(entry);

        // Limit log size
        if (this.logs.length > this.logMaxEntries) {
            this.logs = this.logs.slice(0, this.logMaxEntries);
        }

        // Update UI
        this.renderLogs();
    }

    /**
     * Render logs to DOM
     */
    renderLogs() {
        if (!this.elements.logContent) return;

        // Show last 10 logs
        const recentLogs = this.logs.slice(0, 10);
        const html = recentLogs.map(log => {
            const className = `log-entry ${log.type}`;
            return `<div class="${className}">${this.escapeHtml(log.message)}</div>`;
        }).join('');

        this.elements.logContent.innerHTML = html;

        // Auto-scroll to top (newest)
        this.elements.logContent.scrollTop = 0;
    }

    /**
     * Escape HTML to prevent XSS
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Handle unlocks
     */
    handleUnlock(data) {
        const { item, type } = data;

        // Show unlock notification
        this.addLog(i18n.t('events.unlocked', { item }), 'normal');

        // Show/hide UI elements based on unlock
        switch (type) {
            case 'action':
                if (item === 'throw') {
                    this.elements.throwCandiesBtn?.classList.remove('hidden');
                }
                break;
            case 'resource':
                if (item === 'lollipops') {
                    this.elements.lollipopsDisplay?.classList.remove('hidden');
                }
                if (item === 'stardust') {
                    this.elements.stardustDisplay?.classList.remove('hidden');
                }
                break;
            case 'menu':
                const menuBtn = document.getElementById(`menu-${item}`);
                menuBtn?.classList.remove('hidden');

                // Show menu if first unlock
                this.elements.mainMenu?.classList.remove('hidden');
                break;
        }
    }

    /**
     * Hide intro text and show action buttons
     */
    showActionButtons() {
        this.elements.introText?.classList.add('hidden');
        this.elements.actionButtons?.classList.remove('hidden');
    }

    /**
     * Export save to clipboard
     */
    async exportSave() {
        eventBus.emit('exportSave', {
            callback: (base64) => {
                if (base64) {
                    // Copy to clipboard
                    navigator.clipboard.writeText(base64).then(() => {
                        this.addLog('Save exported to clipboard!', 'normal');
                    }).catch(() => {
                        // Fallback: show in prompt
                        prompt('Save data (copy this):', base64);
                    });
                }
            }
        });
    }

    /**
     * Import save from file
     */
    importSave(file) {
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            eventBus.emit('importSave', { data: content });
        };
        reader.readAsText(file);
    }

    /**
     * Update all displays (useful after language change)
     */
    updateAllDisplays() {
        // Re-render logs with new language
        this.renderLogs();
    }

    /**
     * Show system message (for revelations)
     */
    showSystemMessage(message, duration = 5000) {
        const container = document.getElementById('system-messages');
        if (!container) return;

        container.innerHTML = `<div class="system-message">${this.escapeHtml(message)}</div>`;
        container.classList.remove('hidden');

        if (duration > 0) {
            setTimeout(() => {
                container.classList.add('hidden');
            }, duration);
        }
    }
}
