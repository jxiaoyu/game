import { useState, useCallback } from 'react'
import type { GameProgress } from '../types'

const STORAGE_KEY = 'citywalk-progress'

const defaultProgress: GameProgress = {
  completedLocations: [],
  currentLocationIndex: 0,
  audioUnlocked: false,
}

function loadProgress(): GameProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultProgress
    return { ...defaultProgress, ...JSON.parse(stored) }
  } catch {
    return defaultProgress
  }
}

function saveProgress(progress: GameProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function useProgress() {
  const [progress, setProgress] = useState<GameProgress>(loadProgress)

  const completeLocation = useCallback((locationId: string) => {
    setProgress(prev => {
      // No-op if already completed — prevents double-counting index
      if (prev.completedLocations.includes(locationId)) return prev
      const next: GameProgress = {
        ...prev,
        completedLocations: [...prev.completedLocations, locationId],
        currentLocationIndex: prev.currentLocationIndex + 1,
      }
      saveProgress(next)
      return next
    })
  }, [])

  const unlockAudio = useCallback(() => {
    setProgress(prev => {
      const next = { ...prev, audioUnlocked: true }
      saveProgress(next)
      return next
    })
  }, [])

  const resetProgress = useCallback(() => {
    const fresh = { ...defaultProgress }
    saveProgress(fresh)
    setProgress(fresh)
  }, [])

  const isCompleted = useCallback(
    (locationId: string) => progress.completedLocations.includes(locationId),
    [progress.completedLocations]
  )

  return { progress, completeLocation, unlockAudio, resetProgress, isCompleted }
}
