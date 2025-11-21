/**
 * GlitchSystem - Manages the progressive revelation through glitches
 * As the game progresses, more "reality" glitches appear
 */

import { eventBus } from '../core/EventBus.js';
import { i18n } from '../utils/i18n.js';

export class GlitchSystem {
    constructor() {
        this.consciousnessLevel = 0; // 0-100%
        this.glitchFrequency = 0; // How often glitches occur (0-1)
        this.playTime = 0; // In seconds
        this.glitchCount = 0;
        this.lastGlitchTime = 0;

        // Glitch types and their unlock thresholds (in minutes)
        this.glitchThresholds = {
            subtle: 0,      // Immediate - barely noticeable
            text: 15,       // 15 min - text glitches
            visual: 30,     // 30 min - visual glitches
            system: 45,     // 45 min - system messages
            reality: 60,    // 60 min - reality breaking
            truth: 120      // 120 min - full truth revealed
        };

        this.glitchMessages = {
            subtle: ['glitch_1', 'glitch_4', 'glitch_5'],
            text: ['glitch_2', 'glitch_3', 'glitch_6'],
            system: ['glitch_7', 'mysterious_1', 'mysterious_2'],
            reality: ['mysterious_3']
        };
    }

    /**
     * Initialize the glitch system
     */
    init() {
        eventBus.on('gameTick', (data) => {
            this.update(data.deltaTime);
        });

        eventBus.on('resourceChanged', (data) => {
            this.onResourceChanged(data);
        });
    }

    /**
     * Update glitch system
     */
    update(dt) {
        this.playTime += dt;

        // Calculate glitch frequency based on play time
        const minutes = this.playTime / 60;
        this.glitchFrequency = this.calculateGlitchFrequency(minutes);

        // Trigger random glitches
        if (this.shouldGlitch()) {
            this.triggerRandomGlitch();
        }
    }

    /**
     * Calculate glitch frequency based on time
     */
    calculateGlitchFrequency(minutes) {
        if (minutes < 1) return 0;
        if (minutes < 15) return 0.001; // Very rare
        if (minutes < 30) return 0.005; // Rare
        if (minutes < 60) return 0.01;  // Occasional
        if (minutes < 120) return 0.02; // Frequent
        return 0.05; // Very frequent
    }

    /**
     * Determine if a glitch should occur this tick
     */
    shouldGlitch() {
        const now = this.playTime;
        if (now - this.lastGlitchTime < 5) {
            return false; // Cooldown
        }

        return Math.random() < this.glitchFrequency;
    }

    /**
     * Trigger a random glitch based on current play time
     */
    triggerRandomGlitch() {
        const minutes = this.playTime / 60;
        let availableTypes = [];

        // Determine which glitch types are available
        for (const [type, threshold] of Object.entries(this.glitchThresholds)) {
            if (minutes >= threshold && this.glitchMessages[type]) {
                availableTypes.push(type);
            }
        }

        if (availableTypes.length === 0) return;

        // Pick a random type
        const type = availableTypes[Math.floor(Math.random() * availableTypes.length)];
        const messages = this.glitchMessages[type];
        const messageKey = messages[Math.floor(Math.random() * messages.length)];

        this.triggerGlitch(type, messageKey);
        this.lastGlitchTime = this.playTime;
        this.glitchCount++;
    }

    /**
     * Trigger a specific glitch
     */
    triggerGlitch(type, messageKey = null, params = {}) {
        // Visual glitch effect
        this.triggerVisualGlitch(type);

        // Log glitch message if provided
        if (messageKey) {
            const message = i18n.t(`events.${messageKey}`, params);
            eventBus.emit('addLog', {
                message,
                type: type === 'reality' ? 'error' : 'glitch'
            });
        }

        // Emit glitch event
        eventBus.emit('glitchTriggered', {
            type,
            messageKey,
            consciousnessLevel: this.consciousnessLevel
        });
    }

    /**
     * Trigger visual glitch effect
     */
    triggerVisualGlitch(intensity = 'subtle') {
        const overlay = document.getElementById('glitch-overlay');
        if (!overlay) return;

        overlay.classList.add('active');

        // Different effects based on intensity
        switch (intensity) {
            case 'subtle':
                // Single pixel flash
                this.createPixelGlitch();
                break;
            case 'text':
                // Text corruption
                this.createTextGlitch();
                break;
            case 'visual':
            case 'system':
            case 'reality':
                // Screen glitch
                setTimeout(() => {
                    overlay.classList.remove('active');
                }, 200);
                break;
        }
    }

    /**
     * Create a single pixel glitch
     */
    createPixelGlitch() {
        const pixel = document.createElement('div');
        pixel.style.position = 'absolute';
        pixel.style.width = '1px';
        pixel.style.height = '1px';
        pixel.style.backgroundColor = '#ff00ff';
        pixel.style.left = Math.random() * window.innerWidth + 'px';
        pixel.style.top = Math.random() * window.innerHeight + 'px';
        pixel.style.zIndex = '10000';

        document.body.appendChild(pixel);

        setTimeout(() => {
            pixel.remove();
        }, 100);
    }

    /**
     * Create text glitch effect
     */
    createTextGlitch() {
        // Randomly glitch the candy counter
        const candyValue = document.getElementById('candies-value');
        const glitchText = document.getElementById('candies-glitch');

        if (!candyValue || !glitchText) return;

        const originalText = candyValue.textContent;
        const glitchOptions = [
            i18n.t('glitches.neuronActivations') + ': ' + originalText,
            i18n.t('glitches.dataUnits') + ': ' + originalText,
            'NaN',
            '0x' + parseInt(originalText).toString(16).toUpperCase(),
            originalText + 'e+0'
        ];

        const glitch = glitchOptions[Math.floor(Math.random() * glitchOptions.length)];

        // Show glitch briefly
        glitchText.textContent = glitch;
        glitchText.classList.add('glitch-active');

        setTimeout(() => {
            glitchText.classList.remove('glitch-active');
        }, 100);
    }

    /**
     * Handle resource changes (can trigger special glitches)
     */
    onResourceChanged(data) {
        const { resource, amount } = data;

        // Special glitches at milestones
        if (resource === 'candies') {
            if (amount >= 100 && this.glitchCount === 0) {
                // First major glitch
                this.triggerGlitch('text', 'glitch_6', { value: 10 });
            }
        }
    }

    /**
     * Increase consciousness level
     */
    increaseConsciousness(amount) {
        this.consciousnessLevel = Math.min(100, this.consciousnessLevel + amount);
        eventBus.emit('consciousnessChanged', this.consciousnessLevel);
    }

    /**
     * Get save data
     */
    getSaveData() {
        return {
            consciousnessLevel: this.consciousnessLevel,
            glitchCount: this.glitchCount,
            playTime: this.playTime
        };
    }

    /**
     * Load save data
     */
    loadSaveData(data) {
        if (data.consciousnessLevel !== undefined) {
            this.consciousnessLevel = data.consciousnessLevel;
        }
        if (data.glitchCount !== undefined) {
            this.glitchCount = data.glitchCount;
        }
        if (data.playTime !== undefined) {
            this.playTime = data.playTime;
        }
    }
}
