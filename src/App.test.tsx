import { render, screen } from '@testing-library/react'
import App from '@/App'
import { AppProviders } from '@providers/AppProviders'

describe('App', () => {
  it('renders the fluent typing heading', () => {
    render(
      <AppProviders>
        <App />
      </AppProviders>,
    )
    expect(screen.getByRole('heading', { name: /fluent typing/i })).toBeInTheDocument()
  })
})
