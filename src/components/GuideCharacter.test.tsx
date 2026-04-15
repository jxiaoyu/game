import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { GuideCharacter } from './GuideCharacter'

describe('GuideCharacter', () => {
  it('renders guide message', () => {
    render(
      <GuideCharacter
        message="你好呀！欢迎来到北京胡同！"
        onDismiss={vi.fn()}
      />
    )
    expect(screen.getByText('你好呀！欢迎来到北京胡同！')).toBeInTheDocument()
  })

  it('calls onDismiss when button is clicked', () => {
    const onDismiss = vi.fn()
    render(
      <GuideCharacter
        message="出发吧！"
        onDismiss={onDismiss}
      />
    )
    fireEvent.click(screen.getByRole('button'))
    expect(onDismiss).toHaveBeenCalledOnce()
  })

  it('renders panda emoji', () => {
    render(<GuideCharacter message="hi" onDismiss={vi.fn()} />)
    expect(screen.getByText('🐼')).toBeInTheDocument()
  })
})
