import React, { useState, useEffect, useCallback } from 'react';
import GameStyles from './styles/GameStyles';
import Board from './components/Board';
import GameHeader from './components/GameHeader';

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  const initializeCards = () => {
    return [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
  };

  useEffect(() => {
    setCards(initializeCards());
  }, []);

  const handleCardClick = (clickedCard) => {
    if (flippedCards.length === 2 || clickedCard.isFlipped || clickedCard.isMatched) return;

    const newCards = cards.map(card =>
      card.id === clickedCard.id ? { ...card, isFlipped: true } : card
    );
    setCards(newCards);
    setFlippedCards([...flippedCards, clickedCard]);
  };

  const checkMatch = useCallback(() => {
    if (flippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = flippedCards;

      if (first.emoji === second.emoji) {
        setCards(prev => prev.map(c => c.emoji === first.emoji ? { ...c, isMatched: true } : c));
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === first.id || c.id === second.id ? { ...c, isFlipped: false } : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [flippedCards]);

  useEffect(() => {
    checkMatch();
  }, [flippedCards, checkMatch]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(card => card.isMatched)) {
      setIsWon(true);
    }
  }, [cards]);

  const handleRestart = () => {
    setCards(initializeCards());
    setFlippedCards([]);
    setMoves(0);
    setIsWon(false);
  };

  return (
    <>
      <GameStyles />
      <div className="game-container">
        <GameHeader moves={moves} isWon={isWon} />
        <Board cards={cards} handleCardClick={handleCardClick} />
        <button className="restart-button" onClick={handleRestart}>
          {isWon ? 'Play Again' : 'Restart'}
        </button>
      </div>
    </>
  );
}

export default App;
