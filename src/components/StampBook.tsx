import { motion } from 'framer-motion'
import type { Location } from '../types'

interface StampBookProps {
  locations: Location[]
  completedIds: string[]
  currentIndex: number
  onSelectLocation: (id: string) => void
}

export function StampBook({ locations, completedIds, currentIndex, onSelectLocation }: StampBookProps) {
  const allDone = completedIds.length === locations.length

  return (
    <div style={{ width: '100%', maxWidth: '700px', padding: '24px 16px', textAlign: 'center' }}>
      <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ marginBottom: '32px' }}>
        <div style={{ fontSize: '40px', marginBottom: '8px' }}>🐼</div>
        <h1 style={{ fontSize: '28px', color: '#4a3728', fontWeight: 700 }}>中国小小旅行家</h1>
        <p style={{ fontSize: '16px', color: '#888', marginTop: '6px' }}>
          {allDone ? '🎉 你集齐了所有印章！真棒！' : `已探索 ${completedIds.length} / ${locations.length} 个地方`}
        </p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {locations.map((loc, idx) => {
          const done = completedIds.includes(loc.id)
          const isNext = idx === currentIndex
          const locked = idx > currentIndex

          return (
            <motion.button
              key={loc.id}
              whileHover={!locked ? { scale: 1.05 } : {}}
              whileTap={!locked ? { scale: 0.97 } : {}}
              onClick={() => !locked && onSelectLocation(loc.id)}
              disabled={locked}
              style={{
                background: done ? loc.bgColor : isNext ? '#fff' : '#f5f5f5',
                border: `3px solid ${done ? loc.accentColor : isNext ? '#ffd54f' : '#e0e0e0'}`,
                borderRadius: '16px',
                padding: '16px 8px',
                cursor: locked ? 'not-allowed' : 'pointer',
                opacity: locked ? 0.5 : 1,
                fontFamily: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div style={{ fontSize: '40px' }}>{done ? loc.stampEmoji : isNext ? loc.emoji : '🔒'}</div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#4a3728' }}>{loc.name}</div>
              {done && <div style={{ fontSize: '11px', color: loc.accentColor, fontWeight: 700 }}>✓ 已盖章</div>}
              {isNext && !done && <div style={{ fontSize: '11px', color: '#ff7043', fontWeight: 700 }}>► 出发！</div>}
            </motion.button>
          )
        })}
      </div>

      {allDone && (
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ fontSize: '48px', marginTop: '8px' }}>
          🏅🌈🏅
        </motion.div>
      )}
    </div>
  )
}
