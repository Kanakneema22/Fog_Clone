import React from 'react';

const GameStyles = () => (
  <style>{`
    :root {
      --bg-color: #1c3a4a;
      --card-color: #2b546e;
      --card-face-color: #76c0e2;
      --accent-color: #f7b32b;
      --text-color: #ffffff;
      --shadow-color: #122530;
    }
    body {
      margin: 0;
      font-family: 'Verdana', sans-serif;
      background-color: var(--bg-color);
      color: var(--text-color);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .game-container { display: flex; flex-direction: column; align-items: center; gap: 25px; }
    .header h1 { font-size: 3rem; color: var(--accent-color); text-shadow: 2px 2px 4px var(--shadow-color); }
    .status-bar { font-size: 1.5rem; font-weight: bold; }
    .board { display: grid; grid-template-columns: repeat(4, 100px); grid-template-rows: repeat(4, 100px); gap: 15px; perspective: 1000px; }
    .card { width: 100px; height: 100px; position: relative; transform-style: preserve-3d; transition: transform 0.6s; cursor: pointer; }
    .card.is-flipped { transform: rotateY(180deg); }
    .card-face { position: absolute; width: 100%; height: 100%; backface-visibility: hidden; border-radius: 10px; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 0 0 var(--shadow-color); }
    .card-front { background-color: var(--card-color); font-size: 4rem; color: var(--accent-color); }
    .card-back { background-color: var(--card-face-color); color: var(--bg-color); transform: rotateY(180deg); font-size: 3rem; }
    .card.is-matched { opacity: 0.5; pointer-events: none; }
    .restart-button { background-color: var(--accent-color); color: var(--shadow-color); border: none; padding: 15px 30px; font-size: 1.2rem; font-weight: bold; border-radius: 10px; box-shadow: 0px 5px 0px 0px #b8821b; cursor: pointer; transition: all 0.2s; }
    .restart-button:hover { background-color: #ffc144; transform: translateY(-2px); box-shadow: 0px 7px 0px 0px #b8821b; }
    .restart-button:active { transform: translateY(1px); box-shadow: 0px 4px 0px 0px #b8821b; }
  `}</style>
);

export default GameStyles;
