import React, { useState } from 'react';

type Player = 'X' | 'O';
type CellValue = Player | null;
type BoardState = CellValue[];

const TicTacToe: React.FC = () => {
  const [board, setBoard] = useState<BoardState>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');
  const [winner, setWinner] = useState<Player | 'draw' | null>(null);

  const checkWinner = (squares: BoardState): Player | 'draw' | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }

    return squares.every(cell => cell !== null) ? 'draw' : null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  const renderSquare = (index: number) => (
    <button className="square" onClick={() => handleClick(index)}>
      {board[index]}
    </button>
  );

  const getStatusMessage = () => {
    if (winner === 'draw') return 'Ничья!';
    if (winner) return `Победил: ${winner}!`;
    return `Ходит: ${currentPlayer}`;
  };

  return (
    <div className="game">
      <div className="game-info">
        <div>{getStatusMessage()}</div>
        <button onClick={resetGame}>Новая игра</button>
      </div>
      <div className="board">
        {Array(3)
          .fill(null)
          .map((_, row) =>
            Array(3)
              .fill(null)
              .map((_, col) => renderSquare(row * 3 + col))
          )}
      </div>
    </div>
  );
};

export default TicTacToe;