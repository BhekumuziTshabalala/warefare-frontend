
import React, { useState } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { UIOverlay } from './components/UIOverlay';

function App() {
  const [playerState, setPlayerState] = useState(null);

  return (
    <div className="game-container">
      <GameCanvas onStateUpdate={setPlayerState} />
      <UIOverlay player={playerState} />
    </div>
  );
}

export default App;
