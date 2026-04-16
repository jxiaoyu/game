import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { SceneWrapper } from './SceneWrapper'
import { locations } from '../data/locations'

const loc = locations[0] // beijing-hutong

describe('SceneWrapper', () => {
  it('shows intro phase first with guide message', () => {
    render(
      <SceneWrapper location={loc} onComplete={vi.fn()}>
        {() => <div>scene content</div>}
      </SceneWrapper>
    )
    expect(screen.getByText(loc.guideIntro)).toBeInTheDocument()
  })

  it('advances to task phase after dismissing intro', () => {
    render(
      <SceneWrapper location={loc} onComplete={vi.fn()}>
        {() => <div>scene content</div>}
      </SceneWrapper>
    )
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByText('scene content')).toBeInTheDocument()
  })

  it('shows task description during task phase', () => {
    render(
      <SceneWrapper location={loc} onComplete={vi.fn()}>
        {() => <div>scene content</div>}
      </SceneWrapper>
    )
    fireEvent.click(screen.getByRole('button')) // dismiss intro
    expect(screen.getByText(loc.tasks[0].description)).toBeInTheDocument()
  })
})
