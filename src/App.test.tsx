import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders the dictation playback heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /dictation playback/i })).toBeInTheDocument()
  })
})
