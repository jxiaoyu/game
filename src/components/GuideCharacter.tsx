import { motion } from 'framer-motion'

interface GuideCharacterProps {
  message: string
  onDismiss: () => void
  buttonLabel?: string
}

export function GuideCharacter({
  message,
  onDismiss,
  buttonLabel = '出发！',
}: GuideCharacterProps) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      style={{
        position: 'fixed',
        bottom: '10%',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'flex-end',
        gap: '16px',
        zIndex: 100,
      }}
    >
      {/* 熊猫角色 */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        style={{ fontSize: '72px', lineHeight: 1, userSelect: 'none' }}
      >
        🐼
      </motion.div>

      {/* 对话气泡 */}
      <div
        style={{
          background: 'white',
          borderRadius: '20px 20px 20px 4px',
          padding: '16px 20px',
          maxWidth: '320px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          border: '3px solid #f8c8a0',
        }}
      >
        <p style={{ fontSize: '18px', lineHeight: 1.6, color: '#4a3728', marginBottom: '12px' }}>
          {message}
        </p>
        <button
          onClick={onDismiss}
          style={{
            background: '#ff7043',
            color: 'white',
            border: 'none',
            borderRadius: '40px',
            padding: '10px 28px',
            fontSize: '16px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            width: '100%',
            fontWeight: 'bold',
          }}
        >
          {buttonLabel}
        </button>
      </div>
    </motion.div>
  )
}
