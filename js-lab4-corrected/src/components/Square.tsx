import React from 'react';

interface Props {
  value: string | null;
  onClick: () => void;
  highlight?: boolean;
}

const Square: React.FC<Props> = React.memo(({ value, onClick, highlight }) => {
  return (
    <button
      className={`square ${highlight ? 'highlight' : ''}`}
      onClick={onClick}
    >
      <span className="symbol">{value}</span>
    </button>
  );
});

export default Square;