import { useEffect, useRef, useState } from 'react';
import Card from './Card';

const PAIRS = 8; // letters A–H, two of each
const TIME_LIMIT = 60; // seconds
const CLICK_LIMIT = 30;

export type Result = {
  status: 'success' | 'failed';
  reason?: 'time' | 'clicks'; // why a lost game ended
  time: number;
  clicks: number;
};

type CardData = { id: string; letter: string };

// Fair shuffle (Fisher–Yates).
function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function newDeck(): CardData[] {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, PAIRS).split('');
  return shuffle(letters.flatMap((letter) => [{ id: letter + '1', letter }, { id: letter + '2', letter }]));
}

const Board = ({ onEnd }: { onEnd: (result: Result) => void }) => {
  const [cards] = useState(newDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [clicksLeft, setClicksLeft] = useState(CLICK_LIMIT);
  const ended = useRef(false);

  // Countdown, one tick per second.
  useEffect(() => {
    const timer = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  // Win or lose.
  useEffect(() => {
    if (ended.current) return;
    let result: Pick<Result, 'status' | 'reason'> | null = null;
    if (matched.length === cards.length) result = { status: 'success' };
    else if (timeLeft === 0) result = { status: 'failed', reason: 'time' };
    else if (clicksLeft === 0 && flipped.length === 0) result = { status: 'failed', reason: 'clicks' }; // last pair settled
    if (result) {
      ended.current = true;
      onEnd({ ...result, time: TIME_LIMIT - timeLeft, clicks: CLICK_LIMIT - clicksLeft });
    }
  }, [matched, flipped, timeLeft, clicksLeft, cards.length, onEnd]);

  const handleClick = (card: CardData) => {
    if (ended.current || clicksLeft === 0 || flipped.length === 2) return;
    if (flipped.includes(card.id) || matched.includes(card.id)) return;

    setClicksLeft((c) => c - 1);
    const next = [...flipped, card.id];
    setFlipped(next);

    if (next.length === 2) {
      const [a, b] = next.map((id) => cards.find((c) => c.id === id)!);
      if (a.letter === b.letter) {
        setMatched((m) => [...m, a.id, b.id]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000); // show the mismatch for a second
      }
    }
  };

  return (
    <div className="game">
      <div className="hud">
        <p className="hud-box">
          Time Left: <strong>{timeLeft}s</strong>
        </p>
        <p className="hud-box">
          Clicks Left: <strong>{clicksLeft}</strong>
        </p>
      </div>
      <div className="board">
        {cards.map((card) => (
          <Card
            key={card.id}
            letter={card.letter}
            flipped={flipped.includes(card.id) || matched.includes(card.id)}
            matched={matched.includes(card.id)}
            onClick={() => handleClick(card)}
          />
        ))}
      </div>
    </div>
  );
};

export default Board;
