# Warfare

Warfare is a fast-paced 2D multiplayer shooter game frontend built with React and Vite. It features real-time combat, class-based mechanics, and a custom game engine for smooth performance.

## Features

- **Real-time Multiplayer**: Experience smooth gameplay with client-side prediction.
- **Combat System**: Aim and shoot mechanics using mouse controls.
- **Player Stats**: Real-time UI overlay displaying Health, Shield, Class, and Ammo.
- **Responsive Design**: Adapts to window resizing.
- **Game Loop Engine**: Custom-built game loop and renderer for optimal control over the game state.

## Controls

- **Movement**: Use `W`, `A`, `S`, `D` or Arrow Keys to move your character.
- **Aiming**: Move the mouse cursor to aim.
- **Shooting**: Left-click to fire your weapon.

## Technologies Used

- **React**: UI components and state management.
- **Vite**: Fast build tool and development server.
- **HTML5 Canvas**: High-performance rendering for the game world.
- **JavaScript (ES6+)**: Core game logic and engine.

## Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd warefare
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Game

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the URL shown in the terminal) to play.

## Project Structure

- `src/components`: React components for the game canvas and UI overlay.
- `src/engine`: Core game engine logic including the Game Loop and Renderer.
- `src/api`: Game client for handling server communication.
