import React from 'react';

export default function GameHeader({ moves, isWon }) {
  return (
    <div className="header">
      <h1>Memory Game</h1>
      <div className="status-bar">
        {isWon ? `You won in ${moves} moves!` : `Moves: ${moves}`}
      </div>
    </div>
  );
}
