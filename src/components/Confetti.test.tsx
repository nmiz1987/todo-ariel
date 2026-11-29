import { render, screen } from '@testing-library/react';
import { Confetti, makePieces } from './Confetti';

it('creates pieces from the random source', () => {
  const pieces = makePieces(3, () => 0.5);
  expect(pieces).toHaveLength(3);
  expect(pieces[0]).toMatchObject({ left: 50, drift: 0, round: false });
  expect(makePieces(1, () => 0.9)[0].round).toBe(true);
});

it('renders the requested number of pieces, hidden from screen readers', () => {
  render(<Confetti count={12} />);
  const box = screen.getByTestId('confetti');
  expect(box).toHaveAttribute('aria-hidden', 'true');
  expect(box.querySelectorAll('.confetti-piece')).toHaveLength(12);
});

it('renders 120 pieces by default', () => {
  render(<Confetti />);
  expect(screen.getByTestId('confetti').children).toHaveLength(120);
});
