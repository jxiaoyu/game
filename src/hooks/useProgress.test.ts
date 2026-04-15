import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useProgress } from './useProgress'

beforeEach(() => {
  localStorage.clear()
})

describe('useProgress', () => {
  it('starts with no completed locations', () => {
    const { result } = renderHook(() => useProgress())
    expect(result.current.progress.completedLocations).toEqual([])
    expect(result.current.progress.currentLocationIndex).toBe(0)
  })

  it('completeLocation adds location id and advances index', () => {
    const { result } = renderHook(() => useProgress())
    act(() => {
      result.current.completeLocation('beijing-hutong')
    })
    expect(result.current.progress.completedLocations).toContain('beijing-hutong')
    expect(result.current.progress.currentLocationIndex).toBe(1)
  })

  it('isCompleted returns true for completed locations', () => {
    const { result } = renderHook(() => useProgress())
    act(() => {
      result.current.completeLocation('beijing-hutong')
    })
    expect(result.current.isCompleted('beijing-hutong')).toBe(true)
    expect(result.current.isCompleted('shanghai-waitan')).toBe(false)
  })

  it('persists progress to localStorage', () => {
    const { result } = renderHook(() => useProgress())
    act(() => {
      result.current.completeLocation('beijing-hutong')
    })
    const stored = JSON.parse(localStorage.getItem('citywalk-progress')!)
    expect(stored.completedLocations).toContain('beijing-hutong')
  })

  it('loads progress from localStorage on init', () => {
    localStorage.setItem('citywalk-progress', JSON.stringify({
      completedLocations: ['beijing-hutong'],
      currentLocationIndex: 1,
      audioUnlocked: false,
    }))
    const { result } = renderHook(() => useProgress())
    expect(result.current.progress.completedLocations).toContain('beijing-hutong')
    expect(result.current.progress.currentLocationIndex).toBe(1)
  })

  it('resetProgress clears all progress', () => {
    const { result } = renderHook(() => useProgress())
    act(() => {
      result.current.completeLocation('beijing-hutong')
      result.current.resetProgress()
    })
    expect(result.current.progress.completedLocations).toEqual([])
    expect(result.current.progress.currentLocationIndex).toBe(0)
  })
})
