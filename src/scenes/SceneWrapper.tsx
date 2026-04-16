import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Location, ScenePhase } from '../types'
import { GuideCharacter } from '../components/GuideCharacter'
import { KnowledgeCard } from '../components/KnowledgeCard'
import { StampCelebration } from '../components/StampCelebration'

interface SceneWrapperProps {
  location: Location
  onComplete: () => void
  children: (props: { currentTaskIndex: number; onTaskComplete: () => void }) => React.ReactNode
}

export function SceneWrapper({ location, onComplete, children }: SceneWrapperProps) {
  const [phase, setPhase] = useState<ScenePhase>('intro')
  const [taskIndex, setTaskIndex] = useState(0)

  const handleIntroDismiss = useCallback(() => setPhase('task'), [])

  const handleTaskComplete = useCallback(() => {
    if (taskIndex < location.tasks.length - 1) {
      setTaskIndex(i => i + 1)
    } else {
      setPhase('knowledge')
    }
  }, [taskIndex, location.tasks.length])

  const handleKnowledgeDismiss = useCallback(() => setPhase('stamp'), [])
  const handleStampDone = useCallback(() => onComplete(), [onComplete])

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: location.bgColor,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* 场景名称 */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(255,255,255,0.85)',
          borderRadius: '40px',
          padding: '8px 24px',
          fontSize: '18px',
          fontWeight: 700,
          color: '#4a3728',
          zIndex: 10,
          whiteSpace: 'nowrap',
        }}
      >
        {location.emoji} {location.name}
      </div>

      {/* 任务提示 */}
      {phase === 'task' && (
        <div
          style={{
            position: 'absolute',
            top: '72px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: location.accentColor,
            color: 'white',
            borderRadius: '40px',
            padding: '8px 24px',
            fontSize: '16px',
            fontWeight: 600,
            zIndex: 10,
            whiteSpace: 'nowrap',
            maxWidth: '80vw',
            textAlign: 'center',
          }}
        >
          {location.tasks[taskIndex].description}
        </div>
      )}

      {/* 场景内容 */}
      <div style={{ width: '100%', height: '100%' }}>
        {children({ currentTaskIndex: taskIndex, onTaskComplete: handleTaskComplete })}
      </div>

      {/* 阶段覆盖层 */}
      <AnimatePresence>
        {phase === 'intro' && (
          <GuideCharacter key="guide" message={location.guideIntro} onDismiss={handleIntroDismiss} />
        )}
        {phase === 'knowledge' && (
          <KnowledgeCard key="knowledge" fact={location.knowledgeFact} emoji={location.knowledgeEmoji} onDismiss={handleKnowledgeDismiss} />
        )}
        {phase === 'stamp' && (
          <StampCelebration key="stamp" stampEmoji={location.stampEmoji} locationName={location.name} onDone={handleStampDone} />
        )}
      </AnimatePresence>
    </div>
  )
}
