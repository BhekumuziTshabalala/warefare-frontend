
export class GameClient {
    constructor() {
        this.connected = false;
        this.playerId = null;
        this.players = {};
        this.projectiles = [];
        this.lastUpdate = Date.now();
    }

    async connect() {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        this.connected = true;
        this.playerId = 'player_' + Math.floor(Math.random() * 1000);

        // Initialize self
        this.players[this.playerId] = {
            id: this.playerId,
            x: 400,
            y: 300,
            color: '#00ff00',
            health: 100,
            shield: 50,
            class: 'assault'
        };

        // Add some dummy players
        for (let i = 0; i < 3; i++) {
            const id = 'enemy_' + i;
            this.players[id] = {
                id: id,
                x: Math.random() * 800,
                y: Math.random() * 600,
                color: '#ff0000',
                health: 100,
                shield: 20,
                class: 'scout'
            };
        }

        return this.playerId;
    }


    getState() {
        // Simulate server-side movement for enemies
        const now = Date.now();
        const dt = (now - this.lastUpdate) / 1000;
        this.lastUpdate = now;

        // Move Players
        Object.values(this.players).forEach(p => {
            if (p.id !== this.playerId) {
                // Simple random movement
                p.x += (Math.random() - 0.5) * 100 * dt;
                p.y += (Math.random() - 0.5) * 100 * dt;

                // Keep in bounds
                p.x = Math.max(0, Math.min(800, p.x));
                p.y = Math.max(0, Math.min(600, p.y));

                // Random shooting
                if (Math.random() < 0.01) {
                    const targetId = this.playerId; // Target the player
                    const target = this.players[targetId];
                    if (target) {
                        const angle = Math.atan2(target.y - p.y, target.x - p.x);
                        this.projectiles.push({
                            id: Math.random().toString(36).substr(2, 9),
                            x: p.x,
                            y: p.y,
                            vx: Math.cos(angle) * 400,
                            vy: Math.sin(angle) * 400,
                            ownerId: p.id
                        });
                    }
                }
            }
        });

        // Move Projectiles
        this.projectiles.forEach(proj => {
            proj.x += proj.vx * dt;
            proj.y += proj.vy * dt;
        });

        // Collision Detection
        this.projectiles = this.projectiles.filter(proj => {
            // Check bounds
            if (proj.x < 0 || proj.x > 800 || proj.y < 0 || proj.y > 600) return false;

            let hit = false;
            Object.values(this.players).forEach(player => {
                if (player.id !== proj.ownerId && player.health > 0) {
                    const dx = player.x - proj.x;
                    const dy = player.y - proj.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 20) { // Hit radius
                        hit = true;
                        // Apply Damage
                        const damage = 10;
                        if (player.shield > 0) {
                            player.shield -= damage;
                            if (player.shield < 0) {
                                player.health += player.shield; // Apply remaining damage to health
                                player.shield = 0;
                            }
                        } else {
                            player.health -= damage;
                        }

                        if (player.health < 0) player.health = 0;
                    }
                }
            });
            return !hit;
        });

        return {
            players: this.players,
            projectiles: this.projectiles
        };
    }

    sendAction(action) {
        if (!this.connected) return;

        if (action.type === 'MOVE') {
            const player = this.players[this.playerId];
            if (player && player.health > 0) {
                player.x = action.x;
                player.y = action.y;
            }
        } else if (action.type === 'FIRE') {
            const player = this.players[this.playerId];
            if (player && player.health > 0) {
                this.projectiles.push({
                    id: Math.random().toString(36).substr(2, 9),
                    x: player.x,
                    y: player.y,
                    vx: Math.cos(action.angle) * 400,
                    vy: Math.sin(action.angle) * 400,
                    ownerId: this.playerId
                });
            }
        }
    }
}
