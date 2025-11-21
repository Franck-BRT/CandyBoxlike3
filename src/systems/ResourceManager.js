/**
 * ResourceManager - Handles all game resources (candies, lollipops, etc.)
 */

import { eventBus } from '../core/EventBus.js';

export class ResourceManager {
    constructor() {
        this.resources = {
            candies: 0,
            lollipops: 0,
            stardust: 0,
            chocolateCoins: 0,
            crystals: 0,
            rainbowEssence: 0,
            temporalEnergy: 0
        };

        // Production rates (per second)
        this.productionRates = {
            candies: 10, // Start at 10/sec like original Candy Box
            lollipops: 0,
            stardust: 0
        };

        // Track total resources earned (for achievements)
        this.totalEarned = {
            candies: 0,
            lollipops: 0,
            stardust: 0
        };
    }

    /**
     * Initialize the resource manager
     */
    init() {
        // Listen to game ticks for resource production
        eventBus.on('gameTick', (data) => this.produce(data.deltaTime));
    }

    /**
     * Produce resources based on production rates
     * @param {number} dt - Delta time in seconds
     */
    produce(dt) {
        for (const [resource, rate] of Object.entries(this.productionRates)) {
            if (rate > 0) {
                const amount = rate * dt;
                this.add(resource, amount);
            }
        }
    }

    /**
     * Add resources
     * @param {string} resource - Resource name
     * @param {number} amount - Amount to add
     */
    add(resource, amount) {
        if (this.resources[resource] === undefined) {
            console.warn(`Unknown resource: ${resource}`);
            return;
        }

        this.resources[resource] += amount;

        // Track total earned
        if (this.totalEarned[resource] !== undefined) {
            this.totalEarned[resource] += amount;
        }

        eventBus.emit('resourceChanged', {
            resource,
            amount: this.resources[resource],
            change: amount
        });
    }

    /**
     * Remove resources
     * @param {string} resource - Resource name
     * @param {number} amount - Amount to remove
     * @returns {boolean} - True if successful, false if not enough resources
     */
    remove(resource, amount) {
        if (this.resources[resource] === undefined) {
            console.warn(`Unknown resource: ${resource}`);
            return false;
        }

        if (this.resources[resource] < amount) {
            return false; // Not enough resources
        }

        this.resources[resource] -= amount;

        eventBus.emit('resourceChanged', {
            resource,
            amount: this.resources[resource],
            change: -amount
        });

        return true;
    }

    /**
     * Get resource amount
     */
    get(resource) {
        return this.resources[resource] || 0;
    }

    /**
     * Get all resources
     */
    getAll() {
        return { ...this.resources };
    }

    /**
     * Set resource amount (use with caution)
     */
    set(resource, amount) {
        if (this.resources[resource] === undefined) {
            console.warn(`Unknown resource: ${resource}`);
            return;
        }

        const oldAmount = this.resources[resource];
        this.resources[resource] = amount;

        eventBus.emit('resourceChanged', {
            resource,
            amount,
            change: amount - oldAmount
        });
    }

    /**
     * Set production rate
     */
    setProductionRate(resource, rate) {
        this.productionRates[resource] = rate;

        eventBus.emit('productionRateChanged', {
            resource,
            rate
        });
    }

    /**
     * Get production rate
     */
    getProductionRate(resource) {
        return this.productionRates[resource] || 0;
    }

    /**
     * Check if player can afford something
     */
    canAfford(costs) {
        for (const [resource, amount] of Object.entries(costs)) {
            if (this.get(resource) < amount) {
                return false;
            }
        }
        return true;
    }

    /**
     * Spend resources (multiple at once)
     * @param {Object} costs - Object with resource: amount pairs
     * @returns {boolean} - True if successful
     */
    spend(costs) {
        if (!this.canAfford(costs)) {
            return false;
        }

        for (const [resource, amount] of Object.entries(costs)) {
            this.remove(resource, amount);
        }

        return true;
    }

    /**
     * Get save data
     */
    getSaveData() {
        return {
            resources: { ...this.resources },
            productionRates: { ...this.productionRates },
            totalEarned: { ...this.totalEarned }
        };
    }

    /**
     * Load save data
     */
    loadSaveData(data) {
        if (data.resources) {
            this.resources = { ...this.resources, ...data.resources };
        }
        if (data.productionRates) {
            this.productionRates = { ...this.productionRates, ...data.productionRates };
        }
        if (data.totalEarned) {
            this.totalEarned = { ...this.totalEarned, ...data.totalEarned };
        }

        // Emit events for all resources to update UI
        for (const [resource, amount] of Object.entries(this.resources)) {
            eventBus.emit('resourceChanged', { resource, amount, change: 0 });
        }
    }
}
