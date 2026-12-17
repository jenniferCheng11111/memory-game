// One memory card. It has two real sides: a pixel-heart back and a vintage
// letter front. Flipping turns the whole card, so the letter is never mirrored.

type CardProps = {
  letter: string;
  flipped: boolean;
  matched: boolean;
  onClick: () => void;
};

// The little pixel heart on every card back (each "#" is one pixel).
const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];

function PixelHeart() {
  return (
    <svg className="pixel-heart" viewBox="0 0 7 6" shapeRendering="crispEdges" aria-hidden="true">
      {HEART.flatMap((row, y) =>
        [...row].map((ch, x) => (ch === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} /> : null))
      )}
    </svg>
  );
}

const Card = ({ letter, flipped, matched, onClick }: CardProps) => (
  <button
    type="button"
    className={`card${flipped ? ' flipped' : ''}${matched ? ' matched' : ''}`}
    onClick={onClick}
    aria-label={flipped ? `Letter ${letter}` : 'Face-down card'}
  >
    <span className="card-inner">
      <span className="card-face card-back" aria-hidden="true">
        <span className="tile tile-back">
          <PixelHeart />
        </span>
      </span>
      <span className="card-face card-front">
        <span className={`tile tile-${letter}`}>
          <span className="letter">{letter}</span>
        </span>
      </span>
    </span>
  </button>
);

export default Card;
