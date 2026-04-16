import { useState } from 'react'
import { motion } from 'framer-motion'

interface ChengduPandaProps {
  currentTaskIndex: number
  onTaskComplete: () => void
}

export function ChengduPanda({ currentTaskIndex, onTaskComplete }: ChengduPandaProps) {
  const [pandaFed, setPandaFed] = useState(false)
  const [pandaAwake, setPandaAwake] = useState(false)

  function handleBambooClick() {
    if (currentTaskIndex === 0 && !pandaFed) {
      setPandaFed(true)
      onTaskComplete()
    }
  }

  function handleSleepingPandaClick() {
    if (currentTaskIndex === 1 && !pandaAwake) {
      setPandaAwake(true)
      onTaskComplete()
    }
  }

  return (
    <svg viewBox="0 0 800 500" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="pandaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1F8E9" />
          <stop offset="100%" stopColor="#DCEDC8" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#pandaBg)" />
      <rect y="380" width="800" height="120" fill="#8BC34A" opacity="0.6" />
      <rect y="380" width="800" height="20" fill="#558B2F" opacity="0.5" />

      {/* 竹林背景 */}
      {[60,120,160,680,720,760].map((x,i) => (
        <g key={i}>
          <rect x={x} y="100" width="12" height="300" fill="#558B2F" rx="6" opacity="0.6" />
          <ellipse cx={x+6} cy="100" rx="20" ry="10" fill="#66BB6A" opacity="0.7" />
          <ellipse cx={x+6} cy="160" rx="24" ry="10" fill="#4CAF50" opacity="0.6" />
        </g>
      ))}

      {/* 竹子（任务1可点击） */}
      <motion.g onClick={handleBambooClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.1 } : {}}
        animate={pandaFed ? { x: [0, 80] } : { rotate: [0, 3, -3, 0] }}
        transition={pandaFed ? { duration: 0.5 } : { repeat: Infinity, duration: 2 }}
      >
        {[0,24,48].map((offset) => (
          <g key={offset}>
            <rect x={290+offset} y="200" width="14" height="180" fill="#8BC34A" rx="7" />
            <line x1={290+offset} y1="240" x2={290+offset+14} y2="240" stroke="#558B2F" strokeWidth="3" />
            <line x1={290+offset} y1="290" x2={290+offset+14} y2="290" stroke="#558B2F" strokeWidth="3" />
            <line x1={290+offset} y1="340" x2={290+offset+14} y2="340" stroke="#558B2F" strokeWidth="3" />
          </g>
        ))}
        <ellipse cx="315" cy="200" rx="28" ry="12" fill="#66BB6A" />
        {currentTaskIndex === 0 && !pandaFed && (
          <text x="315" y="420" textAnchor="middle" fontSize="14" fill="#33691E" fontWeight="bold">送竹子！</text>
        )}
      </motion.g>

      {/* 主熊猫 */}
      <g transform="translate(450, 260)">
        <ellipse cx="0" cy="60" rx="55" ry="65" fill="white" />
        <circle cx="0" cy="-20" r="50" fill="white" />
        <circle cx="-35" cy="-60" r="18" fill="#333" />
        <circle cx="35" cy="-60" r="18" fill="#333" />
        <ellipse cx="-16" cy="-26" rx="12" ry="14" fill="#333" />
        <ellipse cx="16" cy="-26" rx="12" ry="14" fill="#333" />
        <circle cx="-13" cy="-24" r="5" fill="white" />
        <circle cx="19" cy="-24" r="5" fill="white" />
        <ellipse cx="0" cy="-8" rx="8" ry="5" fill="#666" />
        <path d="M -8 -2 Q 0 8 8 -2" fill="none" stroke="#666" strokeWidth="2" />
        <ellipse cx="-50" cy="90" rx="20" ry="14" fill="#333" />
        <ellipse cx="50" cy="90" rx="20" ry="14" fill="#333" />
        {pandaFed && (
          <motion.text x="0" y="-80" textAnchor="middle" fontSize="24"
            initial={{ opacity: 0, y: -60 }} animate={{ opacity: [1,0], y: [-80,-110] }} transition={{ duration: 1.5 }}>
            😋 好吃！
          </motion.text>
        )}
      </g>

      {/* 睡觉熊猫（任务2可点击） */}
      <motion.g onClick={handleSleepingPandaClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.1 } : {}}
        animate={{ rotate: pandaAwake ? 0 : [0, 2, -2, 0] }}
        transition={{ repeat: pandaAwake ? 0 : Infinity, duration: 3 }}
        transform="translate(180, 340)"
      >
        <text fontSize="60" y="0">{pandaAwake ? '🐼' : '😴'}</text>
        {currentTaskIndex === 1 && !pandaAwake && (
          <text x="30" y="50" textAnchor="middle" fontSize="14" fill="#33691E" fontWeight="bold">叫醒它！</text>
        )}
      </motion.g>
    </svg>
  )
}
