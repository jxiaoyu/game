import { useState } from 'react'
import { motion } from 'framer-motion'

interface HangzhouXihuProps {
  currentTaskIndex: number
  onTaskComplete: () => void
}

export function HangzhouXihu({ currentTaskIndex, onTaskComplete }: HangzhouXihuProps) {
  const [lotusColored, setLotusColored] = useState(false)
  const [boatRowed, setBoatRowed] = useState(false)

  function handleLotusClick() {
    if (currentTaskIndex === 0 && !lotusColored) {
      setLotusColored(true)
      onTaskComplete()
    }
  }

  function handleBoatClick() {
    if (currentTaskIndex === 1 && !boatRowed) {
      setBoatRowed(true)
      onTaskComplete()
    }
  }

  return (
    <svg viewBox="0 0 800 500" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="xihuSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8F5E9" />
          <stop offset="100%" stopColor="#C8E6C9" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#xihuSky)" />

      {/* 远山 */}
      <ellipse cx="200" cy="280" rx="300" ry="180" fill="#A5D6A7" opacity="0.5" />
      <ellipse cx="650" cy="300" rx="250" ry="160" fill="#81C784" opacity="0.4" />

      {/* 湖面 */}
      <rect y="300" width="800" height="200" fill="#64B5F6" opacity="0.6" />
      <motion.path
        d="M 0 320 Q 100 310 200 320 Q 300 330 400 320 Q 500 310 600 320 Q 700 330 800 320"
        fill="none" stroke="white" strokeWidth="2" opacity="0.5"
        animate={{ d: ['M 0 320 Q 100 310 200 320 Q 300 330 400 320 Q 500 310 600 320 Q 700 330 800 320',
                        'M 0 328 Q 100 318 200 328 Q 300 338 400 328 Q 500 318 600 328 Q 700 338 800 328'] }}
        transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
      />

      {/* 苏堤 */}
      <rect x="100" y="290" width="600" height="20" fill="#8D6E63" rx="4" />

      {/* 柳树 */}
      {[150, 320, 500, 650].map((x, i) => (
        <g key={i}>
          <rect x={x-4} y="240" width="8" height="60" fill="#5D4037" />
          <ellipse cx={x} cy="230" rx="30" ry="40" fill="#66BB6A" opacity="0.8" />
          <motion.path
            d={`M ${x} 250 Q ${x+20} 270 ${x+10} 290`}
            fill="none" stroke="#A5D6A7" strokeWidth="2"
            animate={{ d: [`M ${x} 250 Q ${x+20} 270 ${x+10} 290`, `M ${x} 250 Q ${x-10} 270 ${x-20} 290`] }}
            transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5+i*0.3 }}
          />
        </g>
      ))}

      {/* 荷花（任务1，可点击） */}
      <motion.g onClick={handleLotusClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.15 } : {}}>
        <ellipse cx="380" cy="350" rx="45" ry="20" fill="#4CAF50" opacity="0.8" />
        <ellipse cx="440" cy="360" rx="35" ry="16" fill="#388E3C" opacity="0.7" />
        <line x1="390" y1="350" x2="390" y2="320" stroke="#388E3C" strokeWidth="3" />
        {[0,45,90,135,180,225,270,315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180
          return (
            <ellipse key={i}
              cx={390 + Math.cos(rad)*20} cy={310 + Math.sin(rad)*14}
              rx="12" ry="18"
              fill={lotusColored ? '#F48FB1' : '#ECEFF1'} opacity="0.9"
              transform={`rotate(${angle}, ${390+Math.cos(rad)*20}, ${310+Math.sin(rad)*14})`}
            />
          )
        })}
        <circle cx="390" cy="310" r="10" fill={lotusColored ? '#FF4081' : '#CFD8DC'} />
        {currentTaskIndex === 0 && !lotusColored && (
          <text x="390" y="390" textAnchor="middle" fontSize="14" fill="#388E3C" fontWeight="bold">帮荷花涂色！</text>
        )}
      </motion.g>

      {/* 小船（任务2，可点击） */}
      <motion.g onClick={handleBoatClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.08 } : {}}
        animate={boatRowed ? { x: [0, 150] } : { rotate: [0, 1, -1, 0] }}
        transition={boatRowed ? { duration: 2 } : { repeat: Infinity, duration: 3 }}
      >
        <path d="M 560 360 Q 580 380 640 380 Q 700 380 720 360 Z" fill="#8D6E63" />
        <path d="M 570 360 L 710 360 L 700 345 L 580 345 Z" fill="#A1887F" />
        <path d="M 590 345 Q 640 315 690 345" fill="#FF8A65" opacity="0.8" />
        <motion.line x1="600" y1="370" x2="560" y2="390"
          stroke="#5D4037" strokeWidth="4"
          animate={boatRowed ? { rotate: [0,30,0,-30,0] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
          style={{ transformOrigin: '600px 370px' }}
        />
        {currentTaskIndex === 1 && !boatRowed && (
          <text x="640" y="410" textAnchor="middle" fontSize="14" fill="#4CAF50" fontWeight="bold">点击划船！</text>
        )}
      </motion.g>
    </svg>
  )
}
