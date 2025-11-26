
import React, { useEffect, useRef, useState } from 'react';
import { GameClient } from '../api/GameClient';
import { GameLoop } from '../engine/GameLoop';
import { Renderer } from '../engine/Renderer';

export function GameCanvas({ onStateUpdate }) {
    const canvasRef = useRef(null);
    const [client] = useState(() => new GameClient());
    const rendererRef = useRef(null);
    const loopRef = useRef(null);
    const keysPressed = useRef({});

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        // Initialize Renderer
        const renderer = new Renderer(canvas);
        rendererRef.current = renderer;

        // Handle resizing
        const handleResize = () => {
            renderer.resize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);
        handleResize(); // Initial resize

        // Initialize Game Loop
        const update = (dt) => {
            // Handle Input
            const speed = 200;
            let dx = 0;
            let dy = 0;

            if (keysPressed.current['w'] || keysPressed.current['arrowup']) dy -= 1;
            if (keysPressed.current['s'] || keysPressed.current['arrowdown']) dy += 1;
            if (keysPressed.current['a'] || keysPressed.current['arrowleft']) dx -= 1;
            if (keysPressed.current['d'] || keysPressed.current['arrowright']) dx += 1;

            if (dx !== 0 || dy !== 0) {
                // Normalize vector
                const length = Math.sqrt(dx * dx + dy * dy);
                dx = (dx / length) * speed * dt;
                dy = (dy / length) * speed * dt;

                // Predict local movement immediately for smoothness (client-side prediction)
                const state = client.getState();
                if (state.players && state.players[client.playerId]) {
                    const p = state.players[client.playerId];
                    client.sendAction({
                        type: 'MOVE',
                        x: p.x + dx,
                        y: p.y + dy
                    });
                }
            }
        };

        const render = () => {
            const state = client.getState();
            if (state && client.playerId) {
                renderer.render(state, client.playerId);

                // Update UI
                if (onStateUpdate && state.players[client.playerId]) {
                    onStateUpdate(state.players[client.playerId]);
                }
            }
        };

        const loop = new GameLoop(update, render);
        loopRef.current = loop;

        // Connect and start
        client.connect().then(() => {
            loop.start();
        });

        // Input listeners

        const handleKeyDown = (e) => {
            keysPressed.current[e.key.toLowerCase()] = true;
        };
        const handleKeyUp = (e) => {
            keysPressed.current[e.key.toLowerCase()] = false;
        };
        const handleMouseDown = (e) => {
            const state = client.getState();
            if (state.players && state.players[client.playerId]) {
                const p = state.players[client.playerId];
                // Calculate angle from center of screen (since player is centered? No, player is at absolute coords)
                // Wait, renderer translates to player position? No, renderer draws at absolute coords.
                // But canvas is full screen. We need to map mouse click to world coords if we had a camera.
                // For now, let's assume 1:1 mapping since we don't have a camera system yet.
                // Actually, let's just use the mouse position relative to the player's screen position.
                // Since we don't have a camera system, the player is drawn at their absolute x,y.
                // So mouse event clientX/Y maps to world X/Y directly if no camera transform.

                const angle = Math.atan2(e.clientY - p.y, e.clientX - p.x);
                client.sendAction({
                    type: 'FIRE',
                    angle: angle
                });
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('mousedown', handleMouseDown);

        return () => {
            loop.stop();
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            window.removeEventListener('mousedown', handleMouseDown);
        };
    }, [client, onStateUpdate]);

    return (
        <canvas
            ref={canvasRef}
            style={{ display: 'block', width: '100vw', height: '100vh' }}
        />
    );
}
