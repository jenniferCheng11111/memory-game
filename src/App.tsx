import { useState } from 'react';
import Board, { type Result } from './components/Board';

type Screen = 'start' | 'playing' | 'done';

const App = () => {
  const [screen, setScreen] = useState<Screen>('start');
  const [result, setResult] = useState<Result | null>(null);
  const [round, setRound] = useState(0); // a new number deals a fresh board

  const startGame = () => {
    setResult(null);
    setRound((r) => r + 1);
    setScreen('playing');
  };

  const endGame = (r: Result) => {
    setResult(r);
    setScreen('done');
  };

  return (
    <main className="app">
      <h1 className="title">Memory Game</h1>

      {screen === 'start' && (
        <section className="panel">
          <h2>How to play</h2>
          <p>Flip two cards at a time and find all 8 matching letters.</p>
          <p>
            You have <strong>60 seconds</strong> and <strong>30 clicks</strong>.
          </p>
          <button type="button" className="big-button" onClick={startGame}>
            Start
          </button>
        </section>
      )}

      {screen === 'playing' && <Board key={round} onEnd={endGame} />}

      {screen === 'done' && result && (
        <section className="panel results">
          <h2 className={result.status}>{result.status === 'success' ? 'You Win!' : 'Game Over'}</h2>
          {result.reason && <h3>{result.reason === 'time' ? "Time's up!" : 'Out of clicks!'}</h3>}
          <p>Time Taken: {result.time}s</p>
          <p>Clicks: {result.clicks}</p>
          <button type="button" className="big-button" onClick={startGame}>
            Play again
          </button>
        </section>
      )}
    </main>
  );
};

export default App;
