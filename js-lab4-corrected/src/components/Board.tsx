import React from 'react';
import Square from './Square';

interface Props {
  board: (string | null)[];
  onClick: (i: number) => void;
  winningLine: number[] | null;
}

const Board: React.FC<Props> = ({ board, onClick, winningLine }) => {
  return (
    <div className="board">
      {board.map((value, idx) => (
        <Square
          key={idx}
          value={value}
          highlight={winningLine?.includes(idx)}
          onClick={() => onClick(idx)}
        />
      ))}
    </div>
  );
};

export default Board;
