import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { KnowledgeCard } from './KnowledgeCard'

describe('KnowledgeCard', () => {
  it('renders fact text', () => {
    render(
      <KnowledgeCard
        fact="北京胡同有 700 多年历史"
        emoji="🏘️"
        onDismiss={vi.fn()}
      />
    )
    expect(screen.getByText('北京胡同有 700 多年历史')).toBeInTheDocument()
  })

  it('renders emoji', () => {
    render(<KnowledgeCard fact="fact" emoji="🏘️" onDismiss={vi.fn()} />)
    expect(screen.getByText('🏘️')).toBeInTheDocument()
  })

  it('calls onDismiss when button clicked', () => {
    const onDismiss = vi.fn()
    render(<KnowledgeCard fact="fact" emoji="🏘️" onDismiss={onDismiss} />)
    fireEvent.click(screen.getByRole('button'))
    expect(onDismiss).toHaveBeenCalledOnce()
  })
})
