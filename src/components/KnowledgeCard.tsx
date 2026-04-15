import { motion } from 'framer-motion'

interface KnowledgeCardProps {
  fact: string
  emoji: string
  onDismiss: () => void
}

export function KnowledgeCard({ fact, emoji, onDismiss }: KnowledgeCardProps) {
  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 60, opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.45)',
        zIndex: 200,
        padding: '24px',
      }}
    >
      <div
        style={{
          background: '#fffdf5',
          borderRadius: '24px',
          padding: '36px 32px',
          maxWidth: '420px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          border: '4px solid #ffd54f',
        }}
      >
        <div style={{ fontSize: '12px', fontWeight: 700, color: '#ff7043', letterSpacing: '2px', marginBottom: '12px' }}>
          你知道吗？
        </div>
        <div style={{ fontSize: '64px', margin: '8px 0 16px' }}>{emoji}</div>
        <p style={{ fontSize: '18px', lineHeight: 1.8, color: '#4a3728', marginBottom: '28px' }}>
          {fact}
        </p>
        <button
          onClick={onDismiss}
          style={{
            background: '#ffd54f',
            color: '#4a3728',
            border: 'none',
            borderRadius: '40px',
            padding: '12px 40px',
            fontSize: '18px',
            fontFamily: 'inherit',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          太有趣了！继续 →
        </button>
      </div>
    </motion.div>
  )
}
