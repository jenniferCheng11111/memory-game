import { useState } from 'react';
import Board, { type Result } from './components/Board';

const App = () => {
  const [result, setResult] = useState<Result | null>(null);
  const [round, setRound] = useState(0); // a new number starts a fresh board

  const playAgain = () => {
    setResult(null);
    setRound((r) => r + 1);
  };

  return (
    <main className="app">
      <h1 className="title">Memory Game</h1>
      {result === null ? (
        <Board key={round} onEnd={setResult} />
      ) : (
        <section className="results">
          <h2 className={result.status}>{result.status === 'success' ? 'You Win!' : 'Game Over'}</h2>
          {result.reason && <h3>{result.reason === 'time' ? "Time's up!" : 'Out of clicks!'}</h3>}
          <p>Time Taken: {result.time}s</p>
          <p>Clicks: {result.clicks}</p>
          <button type="button" className="play-again" onClick={playAgain}>
            Play again
          </button>
        </section>
      )}
    </main>
  );
};

export default App;
