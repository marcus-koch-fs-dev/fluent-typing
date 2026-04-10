import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the default Vite heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /vite \+ react/i })).toBeInTheDocument()
  })
})
