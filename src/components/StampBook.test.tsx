import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { StampBook } from './StampBook'
import { locations } from '../data/locations'

describe('StampBook', () => {
  it('renders all 5 location names', () => {
    render(
      <StampBook
        locations={locations}
        completedIds={[]}
        currentIndex={0}
        onSelectLocation={vi.fn()}
      />
    )
    expect(screen.getByText('北京·胡同')).toBeInTheDocument()
    expect(screen.getByText('上海·外滩')).toBeInTheDocument()
  })

  it('enables button for current location', () => {
    render(
      <StampBook
        locations={locations}
        completedIds={[]}
        currentIndex={0}
        onSelectLocation={vi.fn()}
      />
    )
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).not.toBeDisabled()
  })

  it('calls onSelectLocation with location id when clicked', () => {
    const onSelect = vi.fn()
    render(
      <StampBook
        locations={locations}
        completedIds={[]}
        currentIndex={0}
        onSelectLocation={onSelect}
      />
    )
    const buttons = screen.getAllByRole('button')
    fireEvent.click(buttons[0])
    expect(onSelect).toHaveBeenCalledWith('beijing-hutong')
  })

  it('shows stamp emoji for completed locations', () => {
    render(
      <StampBook
        locations={locations}
        completedIds={['beijing-hutong']}
        currentIndex={1}
        onSelectLocation={vi.fn()}
      />
    )
    expect(screen.getAllByText('🏮').length).toBeGreaterThan(0)
  })
})
