import { motion } from 'framer-motion'

interface StampCelebrationProps {
  stampEmoji: string
  locationName: string
  onDone: () => void
}

const CONFETTI_EMOJIS = ['🎉', '⭐', '🌟', '✨', '🎊', '🌈']

export function StampCelebration({ stampEmoji, locationName, onDone }: StampCelebrationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)',
        zIndex: 300,
      }}
    >
      {/* Confetti */}
      {CONFETTI_EMOJIS.map((emoji, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, x: (i - 2.5) * 80, opacity: 1, rotate: 0 }}
          animate={{ y: 500, opacity: 0, rotate: 360 }}
          transition={{ duration: 1.5 + i * 0.2, delay: i * 0.1, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            top: 0,
            fontSize: '32px',
            pointerEvents: 'none',
          }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* Main card */}
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.2 }}
        style={{
          background: 'white',
          borderRadius: '28px',
          padding: '40px 48px',
          textAlign: 'center',
          boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
          border: '5px solid #ffd54f',
        }}
      >
        <div style={{ fontSize: '14px', color: '#ff7043', fontWeight: 700, letterSpacing: '2px', marginBottom: '8px' }}>
          获得印章！
        </div>
        <motion.div
          animate={{ rotate: [0, -15, 15, -10, 10, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ fontSize: '96px', lineHeight: 1, margin: '8px 0 16px' }}
        >
          {stampEmoji}
        </motion.div>
        <div style={{ fontSize: '22px', fontWeight: 700, color: '#4a3728', marginBottom: '8px' }}>
          {locationName}
        </div>
        <div style={{ fontSize: '16px', color: '#888', marginBottom: '28px' }}>
          集章成功！太棒了！
        </div>
        <button
          onClick={onDone}
          style={{
            background: '#ff7043',
            color: 'white',
            border: 'none',
            borderRadius: '40px',
            padding: '14px 48px',
            fontSize: '20px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          继续旅行 →
        </button>
      </motion.div>
    </motion.div>
  )
}
