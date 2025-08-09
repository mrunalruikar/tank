/**
 * Tank Battle Game - Main game logic and rendering
 * 
 * This file contains all the core game mechanics including:
 * - Player and enemy tank behavior
 * - Bullet physics and collision detection
 * - Wall destruction system
 * - Health booster collection
 * - Game state management
 */

// Get the canvas element and 2D rendering context for drawing game graphics
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

/**
 * Central game state object that tracks all game entities and status
 * @type {Object}
 * @property {Tank|null} player - The player's tank instance
 * @property {Tank[]} enemies - Array of enemy tank instances
 * @property {Bullet[]} bullets - Array of active bullets (player and enemy)
 * @property {HealthBooster[]} healthBoosters - Array of health pickup items
 * @property {Wall[]} walls - Array of destructible wall obstacles
 * @property {Object} keys - Object tracking currently pressed keyboard keys
 * @property {boolean} gameRunning - Flag indicating if the game is active
 * @property {number} kills - Number of enemies destroyed by the player
 * @property {number} lives - Number of remaining player lives
 * @property {number} healthBoostersCount - Count of health boosters collected
 */
let gameState = {
    player: null,
    enemies: [],
    bullets: [],
    healthBoosters: [],
    walls: [],
    keys: {},
    gameRunning: true,
    kills: 0,
    lives: 3,
    healthBoostersCount: 10
};

/**
 * Game configuration constants for balancing gameplay mechanics
 * Adjust these values to modify game difficulty and behavior
 * @type {Object}
 */
const CONFIG = {
    PLAYER_SPEED: 2,           // Player movement speed (pixels per frame)
    PLAYER_HEALTH: 100,        // Player starting health points
    ENEMY_SPEED: 0.5,          // Base enemy movement speed
    BULLET_SPEED: 4,           // Player bullet velocity
    ENEMY_BULLET_SPEED: 2.5,   // Enemy bullet velocity (slower than player)
    TANK_SIZE: 25,             // Tank sprite dimensions (square)
    BULLET_SIZE: 4,            // Bullet radius
    HEALTH_SIZE: 15,           // Health booster pickup size
    WALL_SIZE: 30,             // Wall block dimensions
    WALL_HEALTH: 50,           // Wall durability points
    SHOOT_COOLDOWN: 150,       // Player firing rate limit (milliseconds)
    ENEMY_SHOOT_COOLDOWN: 2500 // Enemy firing rate limit (slower than player)
};

/**
 * Tank class representing both player and enemy tank entities
 * Handles movement, shooting, collision detection, and rendering
 */
class Tank {
    /**
     * Create a new tank instance
     * @param {number} x - Initial X position
     * @param {number} y - Initial Y position
     * @param {string} color - Tank color (hex or CSS color name)
     * @param {boolean} isPlayer - Whether this is the player's tank
     */
    constructor(x, y, color, isPlayer = false) {
        this.x = x;
        this.y = y;
        this.angle = 0;                    // Tank facing direction (radians)
        this.color = color;
        this.isPlayer = isPlayer;
        this.health = CONFIG.PLAYER_HEALTH;
        this.maxHealth = CONFIG.PLAYER_HEALTH;
        this.size = CONFIG.TANK_SIZE;
        this.speed = isPlayer ? CONFIG.PLAYER_SPEED : CONFIG.ENEMY_SPEED;
        this.lastShot = 0;                 // Timestamp of last bullet fired
        this.shootCooldown = isPlayer ? CONFIG.SHOOT_COOLDOWN : CONFIG.ENEMY_SHOOT_COOLDOWN;
        
        // Generate random enemy tank type with unique characteristics
        if (!isPlayer) {
            const types = ['basic', 'heavy', 'fast'];
            const type = types[Math.floor(Math.random() * types.length)];
            if (type === 'heavy') {
                // Heavy tank: High health, slow speed, larger size, brown color
                this.health = this.maxHealth = 150;
                this.speed = 1;
                this.color = '#8b4513';
                this.size = 30;
            } else if (type === 'fast') {
                // Fast tank: Low health, high speed, smaller size, green color
                this.health = this.maxHealth = 60;
                this.speed = 2.5;
                this.color = '#32cd32';
                this.size = 20;
            } else {
                // Basic tank: Moderate stats, red color (default)
                this.health = this.maxHealth = 80;
            }
        }
    }

    /**
     * Move the tank in the specified direction with collision detection
     * @param {number} dx - Normalized X direction (-1, 0, or 1)
     * @param {number} dy - Normalized Y direction (-1, 0, or 1)
     */
    move(dx, dy) {
        const newX = this.x + dx * this.speed;
        const newY = this.y + dy * this.speed;
        
        // Check canvas boundaries to prevent tank from moving off-screen
        if (newX >= this.size && newX <= canvas.width - this.size &&
            newY >= this.size && newY <= canvas.height - this.size) {
            
            // Check collision with all walls before moving
            let canMove = true;
            for (let wall of gameState.walls) {
                if (this.collidesWith(newX, newY, wall.x, wall.y, CONFIG.WALL_SIZE, CONFIG.WALL_SIZE)) {
                    canMove = false;
                    break;
                }
            }
            
            // Only update position if movement is valid
            if (canMove) {
                this.x = newX;
                this.y = newY;
            }
        }
        
        // Update tank facing direction (classic tank game 90-degree turns only)
        if (dx !== 0 || dy !== 0) {
            if (Math.abs(dx) > Math.abs(dy)) {
                this.angle = dx > 0 ? 0 : Math.PI; // Right or Left
            } else {
                this.angle = dy > 0 ? Math.PI/2 : -Math.PI/2; // Down or Up
            }
        }
    }

    /**
     * Check collision between tank and a rectangular object
     * @param {number} x - Tank's X position to check
     * @param {number} y - Tank's Y position to check
     * @param {number} rectX - Rectangle's X position
     * @param {number} rectY - Rectangle's Y position
     * @param {number} rectW - Rectangle width
     * @param {number} rectH - Rectangle height
     * @returns {boolean} True if collision detected
     */
    collidesWith(x, y, rectX, rectY, rectW, rectH) {
        return x - this.size < rectX + rectW &&
               x + this.size > rectX &&
               y - this.size < rectY + rectH &&
               y + this.size > rectY;
    }

    /**
     * Fire a bullet from the tank's current position and direction
     * Respects the tank's shooting cooldown to prevent rapid fire
     */
    shoot() {
        const now = Date.now();
        if (now - this.lastShot >= this.shootCooldown) {
            // Calculate bullet spawn position at tank's front edge
            const bulletX = this.x + Math.cos(this.angle) * this.size;
            const bulletY = this.y + Math.sin(this.angle) * this.size;
            
            // Create new bullet and add to game state
            gameState.bullets.push(new Bullet(bulletX, bulletY, this.angle, this.isPlayer));
            this.lastShot = now;
        }
    }

    /**
     * Apply damage to the tank
     * @param {number} damage - Amount of damage to deal
     * @returns {boolean} True if tank is destroyed (health <= 0)
     */
    takeDamage(damage) {
        this.health -= damage;
        return this.health <= 0;
    }

    /**
     * Render the tank on the canvas with proper rotation and health bar
     * Uses canvas transformation to rotate tank sprite based on facing direction
     */
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        
        // Draw tank body (square with colored fill and black outline)
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeRect(-this.size/2, -this.size/2, this.size, this.size);
        
        // Draw tank cannon (dark rectangle extending from center)
        ctx.fillStyle = '#333';
        ctx.fillRect(0, -3, this.size/2 + 5, 6);
        
        // Draw health bar above enemy tanks (player health shown in UI)
        if (!this.isPlayer) {
            ctx.restore();
            const barY = this.y - this.size - 8;
            // Health bar background
            ctx.fillStyle = '#333';
            ctx.fillRect(this.x - this.size/2, barY, this.size, 4);
            // Health bar fill (color changes based on health percentage)
            const healthPercent = this.health / this.maxHealth;
            ctx.fillStyle = healthPercent > 0.5 ? '#0f0' : healthPercent > 0.25 ? '#ff0' : '#f00';
            ctx.fillRect(this.x - this.size/2, barY, this.size * healthPercent, 4);
        } else {
            ctx.restore();
        }
    }
}

/**
 * Bullet class for projectiles fired by tanks
 * Handles bullet physics, collision detection, and rendering
 */
class Bullet {
    /**
     * Create a new bullet instance
     * @param {number} x - Starting X position
     * @param {number} y - Starting Y position
     * @param {number} angle - Direction of travel (radians)
     * @param {boolean} isPlayerBullet - Whether fired by player or enemy
     */
    constructor(x, y, angle, isPlayerBullet) {
        this.x = x;
        this.y = y;
        this.speed = isPlayerBullet ? CONFIG.BULLET_SPEED : CONFIG.ENEMY_BULLET_SPEED;
        this.size = CONFIG.BULLET_SIZE;
        this.isPlayerBullet = isPlayerBullet;
        // Calculate velocity components for smooth movement
        this.vx = Math.cos(angle) * this.speed;
        this.vy = Math.sin(angle) * this.speed;
    }

    /**
     * Update bullet position and check if it's gone off-screen
     * @returns {boolean} True if bullet should be removed (off-screen)
     */
    update() {
        this.x += this.vx;
        this.y += this.vy;
        // Return true if bullet has left the canvas boundaries
        return this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height;
    }

    /**
     * Render the bullet as a colored circle
     * Player bullets are yellow, enemy bullets are orange-red
     */
    draw() {
        ctx.fillStyle = this.isPlayerBullet ? '#ffff00' : '#ff4500';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
        ctx.fill();
    }

    /**
     * Check collision between bullet and a tank using circle-square collision
     * @param {Tank} tank - Tank object to check collision with
     * @returns {boolean} True if bullet hits the tank
     */
    hitsTank(tank) {
        const dx = this.x - tank.x;
        const dy = this.y - tank.y;
        return Math.sqrt(dx * dx + dy * dy) < this.size + tank.size / 2;
    }

    /**
     * Check collision between bullet and a wall using AABB collision
     * @param {Wall} wall - Wall object to check collision with
     * @returns {boolean} True if bullet hits the wall
     */
    hitsWall(wall) {
        return this.x - this.size < wall.x + CONFIG.WALL_SIZE &&
               this.x + this.size > wall.x &&
               this.y - this.size < wall.y + CONFIG.WALL_SIZE &&
               this.y + this.size > wall.y;
    }
}

/**
 * HealthBooster class for health pickup items
 * Provides health restoration when collected by player
 */
class HealthBooster {
    /**
     * Create a new health booster pickup
     * @param {number} x - X position on canvas
     * @param {number} y - Y position on canvas
     */
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = CONFIG.HEALTH_SIZE;
        this.angle = 0;  // Rotation angle for spinning animation
    }

    /**
     * Update health booster animation (spinning effect)
     */
    update() { this.angle += 0.1; }

    /**
     * Render health booster as a spinning green cross
     */
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        // Draw cross shape with green fill
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(-this.size/2, -this.size/6, this.size, this.size/3);  // Horizontal bar
        ctx.fillRect(-this.size/6, -this.size/2, this.size/3, this.size);  // Vertical bar
        // Add darker green outline
        ctx.strokeStyle = '#008800';
        ctx.lineWidth = 1;
        ctx.strokeRect(-this.size/2, -this.size/6, this.size, this.size/3);
        ctx.strokeRect(-this.size/6, -this.size/2, this.size/3, this.size);
        ctx.restore();
    }

    /**
     * Check if health booster is collected by a tank
     * @param {Tank} tank - Tank to check collision with
     * @returns {boolean} True if tank is close enough to collect
     */
    hitsTank(tank) {
        const dx = this.x - tank.x;
        const dy = this.y - tank.y;
        return Math.sqrt(dx * dx + dy * dy) < this.size + tank.size / 2;
    }
}

/**
 * Wall class for destructible obstacles
 * Blocks movement and can be destroyed by bullets
 */
class Wall {
    /**
     * Create a new wall block
     * @param {number} x - X position on canvas
     * @param {number} y - Y position on canvas
     */
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.health = CONFIG.WALL_HEALTH;
        this.maxHealth = CONFIG.WALL_HEALTH;
    }

    /**
     * Apply damage to the wall
     * @param {number} damage - Amount of damage to deal
     * @returns {boolean} True if wall is destroyed (health <= 0)
     */
    takeDamage(damage) {
        this.health -= damage;
        return this.health <= 0;
    }

    /**
     * Render the wall with visual damage indicators
     * Color and cracks change based on remaining health
     */
    draw() {
        const healthPercent = this.health / this.maxHealth;
        // Change wall color based on damage level
        if (healthPercent > 0.6) {
            ctx.fillStyle = '#654321';    // Brown (healthy)
        } else if (healthPercent > 0.3) {
            ctx.fillStyle = '#8B5A2B';    // Light brown (damaged)
        } else {
            ctx.fillStyle = '#A0522D';    // Sandy brown (heavily damaged)
        }
        
        // Draw wall block
        ctx.fillRect(this.x, this.y, CONFIG.WALL_SIZE, CONFIG.WALL_SIZE);
        ctx.strokeStyle = '#4a3218';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, CONFIG.WALL_SIZE, CONFIG.WALL_SIZE);
        
        // Show visual crack damage when wall health is low
        if (healthPercent < 0.8) {
            ctx.strokeStyle = '#000';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(this.x + 5, this.y + 5);
            ctx.lineTo(this.x + 25, this.y + 15);
            ctx.moveTo(this.x + 10, this.y + 20);
            ctx.lineTo(this.x + 20, this.y + 5);
            ctx.stroke();
        }
    }
}

/**
 * AI behavior for enemy tanks
 * Enemies chase the player and shoot when in range
 * @param {Tank} enemy - The enemy tank to update
 */
function updateEnemyAI(enemy) {
    if (!gameState.player || !gameState.gameRunning) return;
    
    // Calculate direction and distance to player
    const dx = gameState.player.x - enemy.x;
    const dy = gameState.player.y - enemy.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Move towards player if not too close (avoid clustering)
    if (distance > enemy.size * 2) {
        enemy.move(dx / distance, dy / distance);
    }
    
    // Shoot at player when within range
    if (distance < 200) {
        enemy.angle = Math.atan2(dy, dx);  // Aim at player
        enemy.shoot();
    }
}

/**
 * Respawn the player after being destroyed
 * Decrements lives and ends game if no lives remaining
 */
function respawnPlayer() {
    // Create new player tank at center of screen
    gameState.player = new Tank(canvas.width / 2, canvas.height / 2, '#4169e1', true);
    gameState.lives--;
    updateUI();
    if (gameState.lives <= 0) endGame(false);
}

/**
 * Initialize a new game session
 * Sets up player, enemies, walls, health boosters, and game state
 */
function initGame() {
    // Create player tank at screen center
    gameState.player = new Tank(canvas.width / 2, canvas.height / 2, '#4169e1', true);
    
    gameState.walls = [];
    
    // Generate procedural wall layout with brick pattern
    for (let x = 0; x < canvas.width; x += CONFIG.WALL_SIZE) {
        for (let y = 0; y < canvas.height; y += CONFIG.WALL_SIZE) {
            // Skip center area for player spawn (create safe zone)
            if (Math.abs(x - canvas.width/2) < 60 && Math.abs(y - canvas.height/2) < 60) {
                continue;
            }
            
            // Randomly place walls (70% density for good gameplay balance)
            if (Math.random() < 0.7) {
                gameState.walls.push(new Wall(x, y));
        }
    }
    
    // Create solid border walls around the entire map
    for (let i = 0; i < canvas.width; i += CONFIG.WALL_SIZE) {
        gameState.walls.push(new Wall(i, 0));  // Top border
        gameState.walls.push(new Wall(i, canvas.height - CONFIG.WALL_SIZE));  // Bottom border
    }
    for (let i = 0; i < canvas.height; i += CONFIG.WALL_SIZE) {
        gameState.walls.push(new Wall(0, i));  // Left border
        gameState.walls.push(new Wall(canvas.width - CONFIG.WALL_SIZE, i));  // Right border
    }
    
    // Spawn enemy tanks at random positions (avoid player spawn area)
    gameState.enemies = [];
    for (let i = 0; i < 3; i++) {
        let x, y, attempts = 0;
        do {
            x = Math.random() * (canvas.width - 50) + 25;
            y = Math.random() * (canvas.height - 50) + 25;
            attempts++;
        } while (attempts < 100 && Math.abs(x - canvas.width/2) < 100 && Math.abs(y - canvas.height/2) < 100);
        gameState.enemies.push(new Tank(x, y, '#dc143c'));
    }
    
    // Place health booster pickups randomly around the map
    gameState.healthBoosters = [];
    for (let i = 0; i < 10; i++) {
        let x, y, attempts = 0;
        do {
            x = Math.random() * (canvas.width - 30) + 15;
            y = Math.random() * (canvas.height - 30) + 15;
            attempts++;
        } while (attempts < 100 && Math.abs(x - canvas.width/2) < 80 && Math.abs(y - canvas.height/2) < 80);
        gameState.healthBoosters.push(new HealthBooster(x, y));
    }
    
    // Initialize game state variables
    gameState.bullets = [];           // Clear any existing bullets
    gameState.kills = 0;              // Reset kill counter
    gameState.lives = 3;              // Reset player lives
    gameState.healthBoostersCount = 10; // Reset booster count
    gameState.gameRunning = true;     // Start the game
    
    updateUI();                       // Update UI display
    hideGameOverScreen();             // Hide game over screen
}

/**
 * Update the game UI elements with current game state
 * Updates health bar, lives, kills, and booster count
 */
function updateUI() {
    document.getElementById('lives').textContent = gameState.lives;
    document.getElementById('kills').textContent = `${gameState.kills}/3`;
    document.getElementById('boosters').textContent = gameState.healthBoostersCount;
    
    // Update player health bar
    if (gameState.player) {
        const healthPercent = gameState.player.health / gameState.player.maxHealth * 100;
        document.getElementById('healthFill').style.width = `${healthPercent}%`;
    }
}

/**
 * End the current game and display results
 * @param {boolean} won - True if player won, false if player lost
 */
function endGame(won) {
    gameState.gameRunning = false;
    const title = document.getElementById('gameOverTitle');
    const message = document.getElementById('gameOverMessage');
    
    // Configure victory or defeat message
    if (won) {
        title.textContent = 'Victory!';
        title.style.color = '#00ff00';
        message.textContent = 'Congratulations! You destroyed all enemy tanks!';
    } else {
        title.textContent = 'Game Over';
        title.style.color = '#ff0000';
        message.textContent = 'You ran out of lives. Better luck next time!';
    }
    
    // Show the game over screen
    document.getElementById('gameOverScreen').classList.remove('hidden');
}

/**
 * Hide the game over screen
 */
function hideGameOverScreen() {
    document.getElementById('gameOverScreen').classList.add('hidden');
}

/**
 * Restart the game by reinitializing all game state
 */
function restartGame() {
    initGame();
}

// Keyboard input event handlers
// Track pressed keys for smooth movement controls
document.addEventListener('keydown', (e) => {
    gameState.keys[e.key.toLowerCase()] = true;
});

document.addEventListener('keyup', (e) => {
    gameState.keys[e.key.toLowerCase()] = false;
});

/**
 * Main game loop - handles input, updates game logic, and renders everything
 * Runs continuously via requestAnimationFrame for smooth 60fps gameplay
 */
function gameLoop() {
    if (!gameState.gameRunning) return;
    
    // Clear the canvas for the new frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Handle player input and movement
    if (gameState.player && gameState.player.health > 0) {
        let dx = 0, dy = 0;
        if (gameState.keys['arrowup']) dy = -1;
        if (gameState.keys['arrowdown']) dy = 1;
        if (gameState.keys['arrowleft']) dx = -1;
        if (gameState.keys['arrowright']) dx = 1;
        
        if (dx !== 0 || dy !== 0) gameState.player.move(dx, dy);
        if (gameState.keys[' ']) gameState.player.shoot();  // Spacebar to shoot
    }
    
    // Update all enemy AI behavior
    for (let enemy of gameState.enemies) updateEnemyAI(enemy);
    
    // Update all bullets and handle collisions
    gameState.bullets = gameState.bullets.filter(bullet => {
        const outOfBounds = bullet.update();
        if (outOfBounds) return false;  // Remove bullets that left the screen
        
        // Check bullet collision with walls
        for (let i = gameState.walls.length - 1; i >= 0; i--) {
            if (bullet.hitsWall(gameState.walls[i])) {
                const destroyed = gameState.walls[i].takeDamage(15);
                if (destroyed) {
                    gameState.walls.splice(i, 1);  // Remove destroyed wall
                }
                return false;  // Remove bullet
            }
        }
        
        // Handle player bullet collisions with enemies
        if (bullet.isPlayerBullet) {
            for (let i = gameState.enemies.length - 1; i >= 0; i--) {
                if (bullet.hitsTank(gameState.enemies[i])) {
                    const destroyed = gameState.enemies[i].takeDamage(30);
                    if (destroyed) {
                        gameState.enemies.splice(i, 1);
                        gameState.kills++;
                        updateUI();
                        if (gameState.kills >= 3) endGame(true);  // Victory condition
                    }
                    return false;  // Remove bullet
                }
            }
        } else {
            // Handle enemy bullet collisions with player
            if (gameState.player && bullet.hitsTank(gameState.player)) {
                const destroyed = gameState.player.takeDamage(25);
                if (destroyed) respawnPlayer();
                updateUI();
                return false;  // Remove bullet
            }
        }
        
        return true;  // Keep bullet in game
    });
    
    // Handle health booster collection
    for (let i = gameState.healthBoosters.length - 1; i >= 0; i--) {
        if (gameState.player && gameState.healthBoosters[i].hitsTank(gameState.player)) {
            // Restore player health (up to maximum)
            gameState.player.health = Math.min(gameState.player.health + 25, gameState.player.maxHealth);
            gameState.healthBoosters.splice(i, 1);  // Remove collected booster
            gameState.healthBoostersCount--;
            updateUI();
        }
    }
    
    // Update health booster animations
    for (let booster of gameState.healthBoosters) booster.update();
    
    // Render all game objects (order matters for layering)
    for (let wall of gameState.walls) wall.draw();                    // Background layer
    for (let booster of gameState.healthBoosters) booster.draw();     // Pickups
    for (let enemy of gameState.enemies) enemy.draw();               // Enemy tanks
    if (gameState.player) gameState.player.draw();                   // Player tank
    for (let bullet of gameState.bullets) bullet.draw();             // Foreground layer
    
    // Schedule next frame
    requestAnimationFrame(gameLoop);
}

// Initialize and start the game when page loads
window.addEventListener('load', () => {
    initGame();   // Set up initial game state
    gameLoop();   // Start the main game loop
});
