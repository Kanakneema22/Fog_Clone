import React from 'react';

export default function Card({ card, handleClick }) {
  return (
    <div
      className={`card ${card.isFlipped ? 'is-flipped' : ''} ${card.isMatched ? 'is-matched' : ''}`}
      onClick={() => handleClick(card)}
    >
      <div className="card-face card-front">?</div>
      <div className="card-face card-back">{card.emoji}</div>
    </div>
  );
}
