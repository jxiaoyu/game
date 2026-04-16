import { useState } from 'react'
import { motion } from 'framer-motion'

interface BeijingWallProps {
  currentTaskIndex: number
  onTaskComplete: () => void
}

export function BeijingWall({ currentTaskIndex, onTaskComplete }: BeijingWallProps) {
  const [wallFixed, setWallFixed] = useState(false)
  const [flagWaved, setFlagWaved] = useState(false)

  function handleBrickClick() {
    if (currentTaskIndex === 0 && !wallFixed) {
      setWallFixed(true)
      onTaskComplete()
    }
  }

  function handleFlagClick() {
    if (currentTaskIndex === 1 && !flagWaved) {
      setFlagWaved(true)
      onTaskComplete()
    }
  }

  return (
    <svg viewBox="0 0 800 500" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="wallSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDE7F6" />
          <stop offset="100%" stopColor="#CE93D8" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#wallSky)" />

      {/* 山脉 */}
      <polygon points="0,300 100,180 200,260 320,140 440,230 560,120 680,200 800,160 800,500 0,500" fill="#9575CD" opacity="0.3" />

      {/* 长城主体 */}
      <rect x="50" y="300" width="700" height="140" fill="#8D6E63" />
      {Array.from({ length: 7 }).map((_,row) =>
        Array.from({ length: 14 }).map((_,col) => (
          <rect key={`${row}-${col}`}
            x={50+col*50+(row%2===0?0:25)} y={300+row*20} width="48" height="18"
            fill="none" stroke="#6D4C41" strokeWidth="1" opacity="0.4" />
        ))
      )}
      {/* 城垛 */}
      {Array.from({ length: 13 }).map((_,i) => (
        <rect key={i} x={65+i*52} y="260" width="32" height="44" fill="#795548" rx="2" />
      ))}

      {/* 缺口砖块（任务1可点击） */}
      <motion.g onClick={handleBrickClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.2 } : {}}>
        {!wallFixed ? (
          <>
            <rect x="360" y="280" width="80" height="60" fill="#EDE7F6" stroke="#9575CD" strokeWidth="2" strokeDasharray="6" rx="4" />
            <text x="400" y="315" textAnchor="middle" fontSize="28">🧱</text>
            {currentTaskIndex === 0 && (
              <text x="400" y="360" textAnchor="middle" fontSize="14" fill="#4527A0" fontWeight="bold">修补缺口！</text>
            )}
          </>
        ) : (
          <>
            <rect x="360" y="280" width="80" height="60" fill="#795548" rx="2" />
            <rect x="362" y="282" width="76" height="14" fill="none" stroke="#6D4C41" strokeWidth="1" opacity="0.5" />
            <rect x="362" y="300" width="76" height="14" fill="none" stroke="#6D4C41" strokeWidth="1" opacity="0.5" />
            <rect x="362" y="318" width="76" height="14" fill="none" stroke="#6D4C41" strokeWidth="1" opacity="0.5" />
          </>
        )}
      </motion.g>

      {/* 烽火台 */}
      <rect x="600" y="200" width="120" height="160" fill="#6D4C41" rx="4" />
      <rect x="590" y="180" width="140" height="30" fill="#795548" rx="4" />
      {[0,1,2,3,4].map(i => (
        <rect key={i} x={595+i*28} y="160" width="20" height="26" fill="#795548" rx="2" />
      ))}

      {/* 旗子（任务2可点击） */}
      <motion.g onClick={handleFlagClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.15 } : {}}>
        <rect x="655" y="100" width="6" height="80" fill="#4E342E" />
        <motion.path
          d="M 661 100 L 720 118 L 661 136 Z"
          fill={flagWaved ? '#F44336' : '#FFCDD2'}
          animate={flagWaved ? {
            d: ['M 661 100 L 720 118 L 661 136 Z','M 661 100 L 730 112 L 661 136 Z','M 661 100 L 715 122 L 661 136 Z']
          } : {}}
          transition={{ repeat: Infinity, duration: 0.8 }}
        />
        {currentTaskIndex === 1 && !flagWaved && (
          <text x="670" y="90" textAnchor="middle" fontSize="14" fill="#4527A0" fontWeight="bold">挥旗！</text>
        )}
      </motion.g>

      {/* 小士兵 */}
      <g transform="translate(620, 340)"><text fontSize="36">💂</text></g>

      {/* 云 */}
      {[{cx:120,cy:80,r:30},{cx:160,cy:72,r:22},{cx:90,cy:78,r:20}].map((c,i) => (
        <motion.ellipse key={i} cx={c.cx} cy={c.cy} rx={c.r} ry={c.r*0.6}
          fill="white" opacity="0.8"
          animate={{ cx: [c.cx, c.cx+15, c.cx] }} transition={{ repeat: Infinity, duration: 6+i }} />
      ))}
    </svg>
  )
}
