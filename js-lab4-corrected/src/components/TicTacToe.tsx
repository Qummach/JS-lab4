import React, { useState } from 'react';
import Board from './Board';

type Player = 'X' | 'O';
type Cell = Player | null;

interface WinnerResult {
  winner: Player | 'draw' | null;
  line: number[] | null;
}

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const TicTacToe: React.FC = () => {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)]);
  const [step, setStep] = useState(0);
  const currentBoard = history[step];

  const currentPlayer: Player = step % 2 === 0 ? 'X' : 'O';

  const checkWinner = (squares: Cell[]): WinnerResult => {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line };
      }
    }
    if (squares.every(Boolean)) return { winner: 'draw', line: null };
    return { winner: null, line: null };
  };

  const result = checkWinner(currentBoard);

  const handleClick = (index: number) => {
    if (currentBoard[index] || result.winner) return;

    const newBoard = [...currentBoard];
    newBoard[index] = currentPlayer;

    const newHistory = history.slice(0, step + 1);
    setHistory([...newHistory, newBoard]);
    setStep(step + 1);
  };

  const goTo = (move: number) => {
    setStep(move);
  };

  const resetGame = () => {
    setHistory([Array(9).fill(null)]);
    setStep(0);
  };

  const statusMessage = (() => {
    if (result.winner === 'draw') return 'Ничья!';
    if (result.winner) return `Победил: ${result.winner}`;
    return `Ходит: ${currentPlayer}`;
  })();

  return (
    <div className="game">
      <div className="game-info">
        <div className="status">{statusMessage}</div>
        <button className="new-game-btn" onClick={resetGame}>Новая игра</button>

        <h3>История ходов</h3>
        <ol className="history">
          {history.map((_, move) => (
            <li key={move}>
              <button
                className={`history-btn ${step === move ? 'active' : ''}`}
                onClick={() => goTo(move)}
              >
                {move === 0 ? 'Начало игры' : `Ход #${move}`}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <Board
        board={currentBoard}
        onClick={handleClick}
        winningLine={result.line}
      />
    </div>
  );
};

export default TicTacToe;