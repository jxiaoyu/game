import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useProgress } from './hooks/useProgress'
import { useSound } from './hooks/useSound'
import { locations } from './data/locations'
import { StampBook } from './components/StampBook'
import { SceneWrapper } from './scenes/SceneWrapper'
import { BeijingHutong } from './scenes/BeijingHutong'
import { ShanghaiWaitan } from './scenes/ShanghaiWaitan'
import { HangzhouXihu } from './scenes/HangzhouXihu'
import { ChengduPanda } from './scenes/ChengduPanda'
import { BeijingWall } from './scenes/BeijingWall'

const SCENE_COMPONENTS = {
  'beijing-hutong': BeijingHutong,
  'shanghai-waitan': ShanghaiWaitan,
  'hangzhou-xihu': HangzhouXihu,
  'chengdu-panda': ChengduPanda,
  'beijing-wall': BeijingWall,
} as const

type LocationId = keyof typeof SCENE_COMPONENTS

export default function App() {
  const { progress, completeLocation, unlockAudio, resetProgress } = useProgress()
  const { play } = useSound(progress.audioUnlocked)
  const [activeLocationId, setActiveLocationId] = useState<LocationId | null>(null)

  const handleSelectLocation = useCallback((id: string) => {
    if (!progress.audioUnlocked) unlockAudio()
    play('click')
    setActiveLocationId(id as LocationId)
  }, [play, unlockAudio, progress.audioUnlocked])

  const handleSceneComplete = useCallback(() => {
    if (!activeLocationId) return
    play('stamp')
    completeLocation(activeLocationId)
    setActiveLocationId(null)
  }, [activeLocationId, completeLocation, play])

  const activeLocation = activeLocationId
    ? locations.find(l => l.id === activeLocationId) ?? null
    : null

  const SceneComponent = activeLocationId ? SCENE_COMPONENTS[activeLocationId] : null

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        {!activeLocationId ? (
          <motion.div key="home"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <StampBook
              locations={locations}
              completedIds={progress.completedLocations}
              currentIndex={progress.currentLocationIndex}
              onSelectLocation={handleSelectLocation}
            />
            {progress.completedLocations.length > 0 && (
              <button onClick={resetProgress} style={{
                position: 'fixed', bottom: '16px', right: '16px',
                background: 'rgba(0,0,0,0.1)', border: 'none', borderRadius: '8px',
                padding: '8px 16px', fontSize: '12px', color: '#888', cursor: 'pointer', fontFamily: 'inherit',
              }}>
                重置进度
              </button>
            )}
          </motion.div>
        ) : (
          activeLocation && SceneComponent && (
            <motion.div key={activeLocationId}
              initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              style={{ width: '100%', height: '100%' }}>
              <SceneWrapper location={activeLocation} onComplete={handleSceneComplete}>
                {({ currentTaskIndex, onTaskComplete }) => (
                  <SceneComponent currentTaskIndex={currentTaskIndex} onTaskComplete={onTaskComplete} />
                )}
              </SceneWrapper>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  )
}
