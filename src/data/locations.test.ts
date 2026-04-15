import { describe, it, expect } from 'vitest'
import { locations } from './locations'

describe('locations data', () => {
  it('has exactly 5 locations', () => {
    expect(locations).toHaveLength(5)
  })

  it('each location has required fields', () => {
    locations.forEach(loc => {
      expect(loc.id).toBeTruthy()
      expect(loc.name).toBeTruthy()
      expect(loc.emoji).toBeTruthy()
      expect(loc.bgColor).toBeTruthy()
      expect(loc.accentColor).toBeTruthy()
      expect(loc.tasks).toHaveLength(2)
      expect(loc.knowledgeFact).toBeTruthy()
      expect(loc.knowledgeEmoji).toBeTruthy()
      expect(loc.stampEmoji).toBeTruthy()
      expect(loc.guideIntro).toBeTruthy()
    })
  })

  it('each task has required fields', () => {
    locations.flatMap(l => l.tasks).forEach(task => {
      expect(task.id).toBeTruthy()
      expect(task.description).toBeTruthy()
      expect(task.targetEmoji).toBeTruthy()
      expect(task.successMessage).toBeTruthy()
    })
  })
})
