import Card from "./Card"; 
import React from "react";
export default function Board({ cards, handleCardClick }) {
  return (
    <div className="board">
      {cards.map(card => (
        <Card key={card.id} card={card} handleClick={handleCardClick} />
      ))}
    </div>
  );
}
