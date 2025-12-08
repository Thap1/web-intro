import { render, screen } from '@testing-library/react'

// Simple component for testing setup verification
function TestComponent({ message }: { message: string }) {
  return <div role="alert">{message}</div>
}

describe('Testing Setup', () => {
  it('renders correctly', () => {
    render(<TestComponent message="Hello Test" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Hello Test')
  })

  it('jest-dom matchers work', () => {
    render(<TestComponent message="Visible" />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeVisible()
  })
})
