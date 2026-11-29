import { render, screen } from '@testing-library/react';
import { ProgressBar } from './ProgressBar';

it('shows progress as text and as an accessible progressbar', () => {
  render(<ProgressBar completed={3} total={7} />);
  const bar = screen.getByRole('progressbar');
  expect(bar).toHaveAttribute('aria-valuenow', '3');
  expect(bar).toHaveAttribute('aria-valuemax', '7');
  expect(screen.getByText('סיימת 3 מתוך 7 משימות')).toBeInTheDocument();
  expect(screen.getByTestId('progress-fill')).toHaveStyle({ width: '43%' });
  expect(document.querySelectorAll('.dot-on')).toHaveLength(3);
});

it('celebrates when complete', () => {
  render(<ProgressBar completed={7} total={7} />);
  expect(screen.getByText('כל המשימות הושלמו!')).toBeInTheDocument();
  expect(screen.getByTestId('progress-fill')).toHaveStyle({ width: '100%' });
});

it('handles an empty list', () => {
  render(<ProgressBar completed={0} total={0} />);
  expect(screen.getByTestId('progress-fill')).toHaveStyle({ width: '0%' });
});
