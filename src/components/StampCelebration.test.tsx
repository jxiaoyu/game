import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { StampCelebration } from './StampCelebration'

describe('StampCelebration', () => {
  it('renders stamp emoji', () => {
    render(<StampCelebration stampEmoji="🏮" locationName="北京·胡同" onDone={vi.fn()} />)
    expect(screen.getByText('🏮')).toBeInTheDocument()
  })

  it('renders location name', () => {
    render(<StampCelebration stampEmoji="🏮" locationName="北京·胡同" onDone={vi.fn()} />)
    expect(screen.getByText('北京·胡同')).toBeInTheDocument()
  })

  it('calls onDone when continue button clicked', () => {
    const onDone = vi.fn()
    render(<StampCelebration stampEmoji="🏮" locationName="北京·胡同" onDone={onDone} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onDone).toHaveBeenCalledOnce()
  })
})
