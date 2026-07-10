import { Square } from '../../atoms';

type SquareValue = string | null;

type BoardProps = {
  board: SquareValue[];
  onSquareClick: (index: number) => void;
  disabled: boolean;
};

export function Board({ board, onSquareClick, disabled }: BoardProps) {
  return (
    <div className="mt-8 grid grid-cols-3 gap-4">
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onClick={() => onSquareClick(index)}
          disabled={disabled || Boolean(value)}
          label={`Square ${index + 1}`}
        />
      ))}
    </div>
  );
}
