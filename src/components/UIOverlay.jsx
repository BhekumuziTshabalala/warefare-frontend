
import React from 'react';


export function UIOverlay({ player }) {
    if (!player) return <div className="ui-loading">Connecting...</div>;

    if (player.health <= 0) {
        return (
            <div className="ui-overlay">
                <div className="game-over">
                    <h1>GAME OVER</h1>
                    <p>You were eliminated.</p>
                    <button onClick={() => window.location.reload()}>Respawn</button>
                </div>
                <style>{`
                    .ui-overlay {
                        position: absolute;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 100%;
                        pointer-events: auto;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background: rgba(0, 0, 0, 0.8);
                    }
                    .game-over {
                        text-align: center;
                        color: white;
                        font-family: 'Segoe UI', sans-serif;
                    }
                    .game-over h1 {
                        font-size: 48px;
                        color: #ff4444;
                        margin-bottom: 10px;
                    }
                    .game-over button {
                        padding: 10px 20px;
                        font-size: 18px;
                        background: #ff4444;
                        color: white;
                        border: none;
                        border-radius: 4px;
                        cursor: pointer;
                        margin-top: 20px;
                    }
                    .game-over button:hover {
                        background: #ff6666;
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div className="ui-overlay">
            <div className="status-panel">
                <div className="bar-container">
                    <div className="label">Health</div>
                    <div className="bar-bg">
                        <div
                            className="bar-fill health"
                            style={{ width: `${player.health}%` }}
                        ></div>
                    </div>
                </div>
                <div className="bar-container">
                    <div className="label">Shield</div>
                    <div className="bar-bg">
                        <div
                            className="bar-fill shield"
                            style={{ width: `${player.shield}%` }}
                        ></div>
                    </div>
                </div>
                <div className="info-row">
                    <div className="info-item">
                        <span className="label">Class:</span>
                        <span className="value">{player.class.toUpperCase()}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Ammo:</span>
                        <span className="value">∞</span>
                    </div>
                </div>
            </div>

            <style>{`
                .ui-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    padding: 20px;
                    box-sizing: border-box;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }
                .ui-loading {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    color: white;
                    font-size: 24px;
                }
                .status-panel {
                    position: absolute;
                    bottom: 20px;
                    left: 20px;
                    background: rgba(0, 0, 0, 0.7);
                    padding: 15px;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    width: 250px;
                }
                .bar-container {
                    margin-bottom: 10px;
                }
                .label {
                    color: #aaa;
                    font-size: 12px;
                    margin-bottom: 4px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }
                .bar-bg {
                    width: 100%;
                    height: 10px;
                    background: #333;
                    border-radius: 5px;
                    overflow: hidden;
                }
                .bar-fill {
                    height: 100%;
                    transition: width 0.2s ease-out;
                }
                .health { background: #ff4444; }
                .shield { background: #00ffff; }
                
                .info-row {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 10px;
                }
                .info-item {
                    display: flex;
                    flex-direction: column;
                }
                .value {
                    color: white;
                    font-weight: bold;
                    font-size: 14px;
                }
            `}</style>
        </div>
    );
}
