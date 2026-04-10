import { render, screen } from '@testing-library/react'
import App from '@/App'

describe('App', () => {
  it('renders the fluent typing heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /fluent typing/i })).toBeInTheDocument()
  })
})
