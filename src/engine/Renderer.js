
export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
    }

    resize(width, height) {
        this.width = width;
        this.height = height;
        this.canvas.width = width;
        this.canvas.height = height;
    }

    clear() {
        this.ctx.fillStyle = '#1a1a1a'; // Dark background
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Draw grid
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 1;
        const gridSize = 50;

        for (let x = 0; x <= this.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.height);
            this.ctx.stroke();
        }

        for (let y = 0; y <= this.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.width, y);
            this.ctx.stroke();
        }
    }

    drawPlayer(player, isSelf) {
        const { x, y, color, health, shield } = player;

        this.ctx.save();
        this.ctx.translate(x, y);

        // Draw Shield
        if (shield > 0) {
            this.ctx.beginPath();
            this.ctx.arc(0, 0, 25, 0, Math.PI * 2);
            this.ctx.strokeStyle = '#00ffff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            this.ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
            this.ctx.fill();
        }

        // Draw Body
        this.ctx.beginPath();
        this.ctx.arc(0, 0, 15, 0, Math.PI * 2);
        this.ctx.fillStyle = color;
        this.ctx.fill();

        // Draw Direction/Weapon (simple line for now)
        this.ctx.beginPath();
        this.ctx.moveTo(0, 0);
        this.ctx.lineTo(20, 0);
        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 3;
        this.ctx.stroke();

        // Draw Health Bar
        this.ctx.fillStyle = 'red';
        this.ctx.fillRect(-20, -30, 40, 5);
        this.ctx.fillStyle = 'green';
        this.ctx.fillRect(-20, -30, 40 * (health / 100), 5);

        // Highlight self
        if (isSelf) {
            this.ctx.strokeStyle = '#ffff00';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(0, 0, 30, 0, Math.PI * 2);
            this.ctx.stroke();
        }

        this.ctx.restore();
    }


    drawProjectile(proj) {
        this.ctx.beginPath();
        this.ctx.arc(proj.x, proj.y, 5, 0, Math.PI * 2);
        this.ctx.fillStyle = '#ffff00';
        this.ctx.fill();
    }

    render(state, selfId) {
        this.clear();

        if (!state || !state.players) return;

        // Draw Projectiles
        if (state.projectiles) {
            state.projectiles.forEach(proj => this.drawProjectile(proj));
        }

        // Draw Players
        Object.values(state.players).forEach(player => {
            if (player.health > 0) {
                this.drawPlayer(player, player.id === selfId);
            }
        });
    }
}
