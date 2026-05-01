import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AgroMart home shell', () => {
  render(<App />);
  expect(screen.getByText('AgroMart', { selector: 'strong' })).toBeInTheDocument();
  expect(screen.getByText(/Product Categories/i)).toBeInTheDocument();
});
