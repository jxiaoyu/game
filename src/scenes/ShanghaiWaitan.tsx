import { useState } from 'react'
import { motion } from 'framer-motion'

interface ShanghaiWaitanProps {
  currentTaskIndex: number
  onTaskComplete: () => void
}

export function ShanghaiWaitan({ currentTaskIndex, onTaskComplete }: ShanghaiWaitanProps) {
  const [shipHonked, setShipHonked] = useState(false)
  const [lightsOn, setLightsOn] = useState(false)

  function handleShipClick() {
    if (currentTaskIndex === 0 && !shipHonked) {
      setShipHonked(true)
      onTaskComplete()
    }
  }

  function handleBuildingClick() {
    if (currentTaskIndex === 1 && !lightsOn) {
      setLightsOn(true)
      onTaskComplete()
    }
  }

  return (
    <svg viewBox="0 0 800 500" style={{ width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lightsOn ? '#1a237e' : '#E3F2FD'} />
          <stop offset="100%" stopColor={lightsOn ? '#283593' : '#90CAF9'} />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#skyGrad)" />
      {/* 江面 */}
      <rect y="360" width="800" height="140" fill="#1565C0" opacity="0.7" />
      {[0, 1, 2, 3].map(i => (
        <motion.path key={i}
          d={`M ${i*200} 380 Q ${i*200+50} 370 ${i*200+100} 380 Q ${i*200+150} 390 ${i*200+200} 380`}
          fill="none" stroke="white" strokeWidth="2" opacity="0.4"
          animate={{ x: [-20, 0, -20] }} transition={{ repeat: Infinity, duration: 2+i*0.5 }} />
      ))}

      {/* 建筑群（任务2可点击） */}
      {[
        { x: 60, w: 80, h: 220 }, { x: 160, w: 60, h: 280 }, { x: 240, w: 100, h: 200 },
        { x: 360, w: 70, h: 300 }, { x: 450, w: 90, h: 240 },
      ].map((b, i) => (
        <motion.rect key={i} x={b.x} y={360-b.h} width={b.w} height={b.h}
          fill={lightsOn ? ['#FFF59D','#FFE082','#FFCC80','#FFF59D','#FFE082'][i] : ['#90A4AE','#78909C','#607D8B','#546E7A','#455A64'][i]}
          stroke={lightsOn ? '#F9A825' : '#37474F'} strokeWidth="2" rx="4"
          onClick={handleBuildingClick}
          style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
          whileHover={currentTaskIndex === 1 ? { scaleY: 1.02 } : {}}
        />
      ))}
      {!lightsOn && currentTaskIndex === 1 && (
        <text x="300" y="180" textAnchor="middle" fontSize="18" fill="#0D47A1" fontWeight="bold">点击建筑开灯！</text>
      )}
      {lightsOn && (
        <text x="300" y="180" textAnchor="middle" fontSize="18" fill="#FFF9C4" fontWeight="bold">✨ 外滩亮起来了！</text>
      )}

      {/* 轮船（任务1可点击） */}
      <motion.g onClick={handleShipClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.08 } : {}}
        animate={{ x: shipHonked ? [0, 30, 80] : [0, 6, 0, -6, 0] }}
        transition={shipHonked ? { duration: 2 } : { repeat: Infinity, duration: 3 }}
      >
        <ellipse cx="600" cy="390" rx="90" ry="22" fill="#E53935" />
        <rect x="525" y="368" width="150" height="22" fill="#E53935" rx="4" />
        <rect x="560" y="330" width="80" height="38" fill="white" rx="4" />
        <rect x="575" y="310" width="50" height="24" fill="#BBDEFB" rx="4" />
        <rect x="595" y="290" width="16" height="32" fill="#37474F" rx="3" />
        {shipHonked && (
          <motion.text x="600" y="270" textAnchor="middle" fontSize="20"
            initial={{ opacity: 0, y: 290 }} animate={{ opacity: [1,0], y: [270,240] }} transition={{ duration: 1 }}>
            💨 呜——！
          </motion.text>
        )}
        {currentTaskIndex === 0 && !shipHonked && (
          <text x="600" y="430" textAnchor="middle" fontSize="14" fill="#E53935" fontWeight="bold">点击鸣笛！</text>
        )}
      </motion.g>
    </svg>
  )
}
