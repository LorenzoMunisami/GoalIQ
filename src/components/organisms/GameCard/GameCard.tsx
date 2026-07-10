import { Heading, StatusText, PrimaryButton } from '../../atoms';
import { Board } from '../../molecules';

type SquareValue = string | null;

type GameCardProps = {
  title: string;
  status: string;
  board: SquareValue[];
  onSquareClick: (index: number) => void;
  onReset: () => void;
  isInteractionDisabled: boolean;
};

export function GameCard({
  title,
  status,
  board,
  onSquareClick,
  onReset,
  isInteractionDisabled,
}: GameCardProps) {
  return (
    <div className="mx-auto w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/70">
      <Heading>{title}</Heading>
      <StatusText>{status}</StatusText>
      <Board board={board} onSquareClick={onSquareClick} disabled={isInteractionDisabled} />
      <PrimaryButton onClick={onReset}>Reset game</PrimaryButton>
    </div>
  );
}
