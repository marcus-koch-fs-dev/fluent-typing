import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '@/App';
import { ThemeProvider } from '@/context/ThemeContext';

describe('App', () => {
  it('renders the shell heading and visible navigation actions', () => {
    render(
      <MemoryRouter initialEntries={['/dictate']}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: /fluent typing/i })).toBeInTheDocument();
    const navigation = screen.getByLabelText(/primary navigation/i);
    expect(within(navigation).getByRole('link', { name: /^dictate$/i })).toBeInTheDocument();
    expect(within(navigation).getByRole('link', { name: /^motorik$/i })).toBeInTheDocument();
    expect(within(navigation).getByRole('button', { name: /^stats$/i })).toBeInTheDocument();
    expect(screen.queryByText(/showCurrentProgress/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/showTypingArea/i)).not.toBeInTheDocument();
  });
});
