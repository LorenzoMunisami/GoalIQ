import { useState } from 'react';
import { GameCard } from './components/organisms';

type SquareValue = string | null;

type BoardState = SquareValue[];

const winningLines: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function createInitialBoard(): BoardState {
  return Array(9).fill(null);
}

function computeWinner(board: BoardState): SquareValue {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function getStatus(board: BoardState, nextPlayer: 'X' | 'O'): string {
  const winner = computeWinner(board);
  if (winner) {
    return `Winner: ${winner}`;
  }
  if (board.every(Boolean)) {
    return 'Draw';
  }
  return `Next player: ${nextPlayer}`;
}

function App() {
  const [board, setBoard] = useState<BoardState>(createInitialBoard());
  const [nextPlayer, setNextPlayer] = useState<'X' | 'O'>('X');

  const winner = computeWinner(board);
  const status = getStatus(board, nextPlayer);

  const handleSquareClick = (index: number) => {
    if (board[index] || winner) {
      return;
    }

    const nextBoard = [...board];
    nextBoard[index] = nextPlayer;
    setBoard(nextBoard);
    setNextPlayer(nextPlayer === 'X' ? 'O' : 'X');
  };

  const handleReset = () => {
    setBoard(createInitialBoard());
    setNextPlayer('X');
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <GameCard
        title="Tic Tac Toe"
        status={status}
        board={board}
        onSquareClick={handleSquareClick}
        onReset={handleReset}
        isInteractionDisabled={Boolean(winner)}
      />
    </div>
  );
}

export default App;
