/**
 * GameLoop - Handles the main game tick and updates
 * Runs at configurable FPS (default 10 for idle game feel)
 */

import { eventBus } from './EventBus.js';

export class GameLoop {
    constructor(ticksPerSecond = 10) {
        this.ticksPerSecond = ticksPerSecond;
        this.tickInterval = 1000 / ticksPerSecond; // ms per tick
        this.lastTickTime = 0;
        this.isRunning = false;
        this.tickCount = 0;
        this.deltaTime = 0;
        this.rafId = null;

        // For performance monitoring
        this.fps = 0;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;
    }

    /**
     * Start the game loop
     */
    start() {
        if (this.isRunning) return;

        this.isRunning = true;
        this.lastTickTime = performance.now();
        this.lastFpsUpdate = performance.now();

        eventBus.emit('gameLoopStarted');
        this.loop(performance.now());
    }

    /**
     * Stop the game loop
     */
    stop() {
        this.isRunning = false;
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }

        eventBus.emit('gameLoopStopped');
    }

    /**
     * Main loop function
     */
    loop(currentTime) {
        if (!this.isRunning) return;

        // Calculate delta time
        this.deltaTime = currentTime - this.lastTickTime;

        // Tick if enough time has passed
        if (this.deltaTime >= this.tickInterval) {
            this.tick(this.deltaTime / 1000); // Convert to seconds
            this.lastTickTime = currentTime;
            this.tickCount++;
        }

        // Update FPS counter
        this.frameCount++;
        if (currentTime - this.lastFpsUpdate >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastFpsUpdate = currentTime;
            eventBus.emit('fpsUpdated', this.fps);
        }

        // Continue loop
        this.rafId = requestAnimationFrame((time) => this.loop(time));
    }

    /**
     * Game tick - called at fixed rate
     * @param {number} dt - Delta time in seconds
     */
    tick(dt) {
        eventBus.emit('gameTick', {
            tickCount: this.tickCount,
            deltaTime: dt
        });
    }

    /**
     * Set tick rate (ticks per second)
     */
    setTickRate(ticksPerSecond) {
        this.ticksPerSecond = ticksPerSecond;
        this.tickInterval = 1000 / ticksPerSecond;
    }

    /**
     * Get current tick count
     */
    getTickCount() {
        return this.tickCount;
    }

    /**
     * Get current FPS
     */
    getFPS() {
        return this.fps;
    }
}
