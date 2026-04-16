import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface BeijingHutongProps {
  currentTaskIndex: number
  onTaskComplete: () => void
}

export function BeijingHutong({ currentTaskIndex, onTaskComplete }: BeijingHutongProps) {
  const [lanternHung, setLanternHung] = useState(false)
  const [catFed, setCatFed] = useState(false)

  function handleLanternClick() {
    if (currentTaskIndex === 0 && !lanternHung) {
      setLanternHung(true)
      onTaskComplete()
    }
  }

  function handleCatClick() {
    if (currentTaskIndex === 1 && !catFed) {
      setCatFed(true)
      onTaskComplete()
    }
  }

  return (
    <svg viewBox="0 0 800 500" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      {/* 天空背景 */}
      <rect width="800" height="500" fill="#FFF3E0" />
      {/* 地面 */}
      <rect y="380" width="800" height="120" fill="#D7A66A" />

      {/* 左侧四合院 */}
      <rect x="0" y="120" width="220" height="280" fill="#C9956A" rx="4" />
      <rect x="20" y="140" width="180" height="200" fill="#E8C49A" rx="4" />
      <rect x="80" y="280" width="60" height="100" fill="#8B5E3C" rx="4" />
      <circle cx="133" cy="330" r="5" fill="#FFD700" />
      <polygon points="0,120 110,60 220,120" fill="#8B3A3A" />

      {/* 右侧四合院 */}
      <rect x="580" y="120" width="220" height="280" fill="#C9956A" rx="4" />
      <rect x="600" y="140" width="180" height="200" fill="#E8C49A" rx="4" />
      <rect x="660" y="280" width="60" height="100" fill="#8B5E3C" rx="4" />
      <circle cx="713" cy="330" r="5" fill="#FFD700" />
      <polygon points="580,120 690,60 800,120" fill="#8B3A3A" />

      {/* 横梁 */}
      <line x1="220" y1="180" x2="580" y2="180" stroke="#8B5E3C" strokeWidth="8" />

      {/* 灯笼（任务1，可点击） */}
      <motion.g
        onClick={handleLanternClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.15 } : {}}
        animate={currentTaskIndex === 0 && !lanternHung ? { y: [0, -6, 0] } : {}}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <line x1="400" y1="180" x2="400" y2={lanternHung ? 220 : 300} stroke="#8B5E3C" strokeWidth="3" />
        <ellipse cx="400" cy={lanternHung ? 260 : 340} rx="28" ry="38" fill="#FF3D00" />
        <ellipse cx="400" cy={lanternHung ? 260 : 340} rx="28" ry="38" fill="none" stroke="#B71C1C" strokeWidth="3" />
        {[-14, 0, 14].map(x => (
          <line key={x} x1={400 + x} y1={lanternHung ? 230 : 310} x2={400 + x} y2={lanternHung ? 290 : 370} stroke="#B71C1C" strokeWidth="1.5" opacity="0.5" />
        ))}
        <line x1="400" y1={lanternHung ? 298 : 378} x2="400" y2={lanternHung ? 320 : 400} stroke="#FFD700" strokeWidth="3" />
        {!lanternHung && currentTaskIndex === 0 && (
          <text x="400" y="420" textAnchor="middle" fontSize="14" fill="#FF3D00" fontWeight="bold">点击我！</text>
        )}
      </motion.g>

      {/* 小猫（任务2，可点击） */}
      <motion.g
        onClick={handleCatClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.2 } : {}}
        animate={currentTaskIndex === 1 && !catFed ? { x: [0, 4, -4, 0] } : {}}
        transition={{ repeat: Infinity, duration: 1 }}
      >
        <text x="530" y="380" fontSize="52" textAnchor="middle">{catFed ? '😸' : '🐱'}</text>
        {currentTaskIndex === 1 && !catFed && (
          <text x="530" y="408" textAnchor="middle" fontSize="14" fill="#FF3D00" fontWeight="bold">点击我！</text>
        )}
      </motion.g>

      {/* 完成提示 */}
      <AnimatePresence>
        {lanternHung && currentTaskIndex >= 1 && (
          <motion.text x="400" y="80" textAnchor="middle" fontSize="18" fill="#E65100" fontWeight="bold"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            🏮 灯笼挂好啦！
          </motion.text>
        )}
      </AnimatePresence>
    </svg>
  )
}
