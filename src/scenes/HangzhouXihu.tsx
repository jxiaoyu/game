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
        <linearGradient id="xihuSky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8DFF0" />
          <stop offset="40%" stopColor="#D8EAF5" />
          <stop offset="100%" stopColor="#E8F4F8" />
        </linearGradient>
        <linearGradient id="xihuLake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7BB8D0" />
          <stop offset="100%" stopColor="#4A8FB0" />
        </linearGradient>
        <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A8A60" />
          <stop offset="100%" stopColor="#4A7850" />
        </linearGradient>
        <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7AAA80" />
          <stop offset="100%" stopColor="#5A8A60" />
        </linearGradient>
        <linearGradient id="hill3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9AC0A0" />
          <stop offset="100%" stopColor="#7AAA80" />
        </linearGradient>
        <filter id="mist">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Sky */}
      <rect width="800" height="500" fill="url(#xihuSky2)" />

      {/* === BACKGROUND HILLS (3 layers, misty) === */}
      {/* Far hills - lightest */}
      <ellipse cx="150" cy="220" rx="220" ry="120" fill="#B8D0B8" opacity="0.6" />
      <ellipse cx="400" cy="210" rx="250" ry="100" fill="#B0C8B0" opacity="0.5" />
      <ellipse cx="650" cy="225" rx="200" ry="110" fill="#B8D0B8" opacity="0.55" />

      {/* Mid hills */}
      <path d="M 0,260 Q 100,180 250,210 Q 380,195 480,220 Q 580,240 680,200 Q 750,180 800,215 L 800,320 L 0,320 Z" fill="url(#hill3)" opacity="0.75" />

      {/* Near hills */}
      <path d="M 0,290 Q 120,230 280,255 Q 420,240 520,265 Q 640,255 800,270 L 800,340 L 0,340 Z" fill="url(#hill2)" opacity="0.85" />

      {/* === LEIFENG PAGODA (right background, on hill) === */}
      <g transform="translate(640, 130)" opacity="0.85">
        {/* Hill */}
        <ellipse cx="40" cy="130" rx="80" ry="45" fill="#5A8050" />
        {/* Pagoda - 5 stories */}
        {[0, 1, 2, 3, 4].map(i => {
          const storyH = 22
          const storyW = 44 - i * 6
          const y = i * storyH
          return (
            <g key={i}>
              <rect x={20 - storyW / 2 + 22} y={y + 20} width={storyW} height={storyH} fill={i % 2 === 0 ? '#8B6340' : '#7A5530'} />
              {/* Eave */}
              <path d={`M ${20 - storyW / 2 - 5 + 22},${y + 20} Q ${22},${y + 14} ${20 + storyW / 2 + 5 + 22},${y + 20}`}
                fill="#5A4020" />
            </g>
          )
        })}
        {/* Spire */}
        <polygon points="22,20 42,20 32,-10" fill="#6A4A28" />
        <rect x="30" y="-18" width="4" height="10" fill="#4A3018" />
      </g>

      {/* === MIST PATCHES on water === */}
      <ellipse cx="200" cy="330" rx="120" ry="18" fill="white" opacity="0.25" filter="url(#mist)" />
      <ellipse cx="550" cy="355" rx="100" ry="15" fill="white" opacity="0.2" filter="url(#mist)" />
      <ellipse cx="380" cy="380" rx="80" ry="12" fill="white" opacity="0.18" filter="url(#mist)" />

      {/* === LAKE === */}
      <rect y="305" width="800" height="195" fill="url(#xihuLake)" />
      {/* Ripples */}
      {[0, 1, 2, 3].map(i => (
        <motion.path key={i}
          d={`M ${i * 220} ${330 + i * 20} Q ${i * 220 + 60} ${322 + i * 20} ${i * 220 + 140} ${330 + i * 20} Q ${i * 220 + 200} ${338 + i * 20} ${i * 220 + 280} ${330 + i * 20}`}
          fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5"
          animate={{ x: [-20, 20, -20] }} transition={{ repeat: Infinity, duration: 3 + i }} />
      ))}

      {/* === SU CAUSEWAY === */}
      {/* Causeway path */}
      <path d="M 0,340 Q 200,320 350,335 Q 500,350 650,325 Q 750,315 800,320 L 800,360 Q 700,350 550,365 Q 400,375 250,360 Q 100,355 0,365 Z"
        fill="#8A7A60" opacity="0.8" />

      {/* Stone arch bridge */}
      <g transform="translate(310, 310)">
        <path d="M 0,50 Q 0,10 40,10 Q 80,10 80,50" fill="none" stroke="#7A6A50" strokeWidth="12" />
        <rect x="-5" y="48" width="90" height="10" fill="#9A8A6A" />
        {/* Railing posts */}
        {[0, 15, 30, 45, 60, 75].map(x => (
          <rect key={x} x={x} y="30" width="4" height="18" fill="#8A7A5A" />
        ))}
        <rect x="-2" y="28" width="84" height="4" fill="#AA9870" />
      </g>

      {/* === WILLOW TREES along causeway === */}
      {[80, 200, 480, 600, 720].map((x, idx) => {
        const h = 80 + idx * 8
        return (
          <g key={idx} transform={`translate(${x}, ${310 - h + 40})`}>
            <rect x="-4" y="0" width="8" height={h} fill="#5A4A2A" />
            {/* Cascading branches */}
            {[-30, -20, -10, 0, 10, 20, 30].map((dx, bi) => (
              <motion.path key={bi}
                d={`M 0,${h * 0.3} Q ${dx * 1.5},${h * 0.6} ${dx * 2},${h * 0.95}`}
                fill="none" stroke="#6A9A60" strokeWidth={bi === 3 ? 3 : 2} opacity="0.8"
                animate={{
                  d: [
                    `M 0,${h * 0.3} Q ${dx * 1.5},${h * 0.6} ${dx * 2},${h * 0.95}`,
                    `M 0,${h * 0.3} Q ${dx * 1.2},${h * 0.65} ${dx * 2.2},${h * 0.95}`,
                  ]
                }}
                transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 + bi * 0.3 }}
              />
            ))}
          </g>
        )
      })}

      {/* === LOTUS POND (left foreground) === */}
      {/* Lily pads */}
      {[
        { cx: 120, cy: 430, rx: 35, ry: 18, r: 0 }, { cx: 160, cy: 455, rx: 28, ry: 15, r: 20 },
        { cx: 80, cy: 460, rx: 32, ry: 16, r: -15 }, { cx: 200, cy: 445, rx: 25, ry: 13, r: 10 },
        { cx: 55, cy: 440, rx: 22, ry: 12, r: 30 }, { cx: 230, cy: 470, rx: 30, ry: 14, r: -5 }
      ].map((p, i) => (
        <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry}
          fill="#3A8040" opacity="0.85" transform={`rotate(${p.r},${p.cx},${p.cy})`} />
      ))}

      {/* INTERACTIVE LOTUS (Task 0) */}
      <motion.g onClick={handleLotusClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.12 } : {}}
        animate={currentTaskIndex === 0 && !lotusColored ? { y: [0, -4, 0] } : {}}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        {/* Stem */}
        <path d="M 140,470 Q 145,450 148,430" fill="none" stroke="#3A7030" strokeWidth="3" />
        {/* Petals — 8 petals arranged in circle */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = angle * Math.PI / 180
          const cx = 148 + Math.cos(rad) * 18
          const cy = 415 + Math.sin(rad) * 12
          return (
            <ellipse key={i} cx={cx} cy={cy} rx="11" ry="16"
              fill={lotusColored ? (i < 4 ? '#FF80A0' : '#FF9EB8') : (i < 4 ? '#F0E8E0' : '#EDE0D8')}
              transform={`rotate(${angle + 90},${cx},${cy})`}
              opacity="0.95" />
          )
        })}
        {/* Center */}
        <circle cx="148" cy="415" r="9" fill={lotusColored ? '#FFD0A0' : '#F5E8D0'} />
        {/* Stamens */}
        {[0, 60, 120, 180, 240, 300].map((a, i) => {
          const r = a * Math.PI / 180
          return <circle key={i} cx={148 + Math.cos(r) * 5} cy={415 + Math.sin(r) * 5} r="2" fill={lotusColored ? '#FF8080' : '#D8C0A0'} />
        })}
        {currentTaskIndex === 0 && !lotusColored && (
          <motion.text x="148" y="450" textAnchor="middle" fontSize="13" fill="#2E7D32" fontWeight="bold"
            animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            帮荷花涂色！
          </motion.text>
        )}
      </motion.g>

      {/* Small background lotus flowers */}
      {[{ x: 85, y: 445 }, { x: 210, y: 460 }, { x: 60, y: 452 }].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="8" fill="#F8E8E0" opacity="0.7" />
          {[0, 60, 120, 180, 240, 300].map((a, j) => {
            const r = a * Math.PI / 180
            return <ellipse key={j} cx={p.x + Math.cos(r) * 10} cy={p.y + Math.sin(r) * 7} rx="6" ry="9"
              fill="#F8DDD8" transform={`rotate(${a + 90},${p.x + Math.cos(r) * 10},${p.y + Math.sin(r) * 7})`} opacity="0.7" />
          })}
        </g>
      ))}

      {/* === TRADITIONAL BOAT (Task 1) === */}
      <motion.g
        onClick={handleBoatClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.06 } : {}}
        animate={boatRowed
          ? { x: [0, 80, 180], y: [0, -5, 0] }
          : { y: [0, 4, 0], rotate: [0, 0.8, 0] }}
        transition={boatRowed ? { duration: 3 } : { repeat: Infinity, duration: 3.5 }}
      >
        {/* Hull */}
        <path d="M 440,355 Q 445,375 530,378 Q 620,378 630,355 Z" fill="#6B4226" />
        <path d="M 445,345 L 625,345 L 630,355 L 440,355 Z" fill="#8B5A34" />
        {/* Deck planks */}
        {[450, 480, 510, 540, 570, 600].map(x => (
          <line key={x} x1={x} y1="345" x2={x + 3} y2="354" stroke="#7A4A28" strokeWidth="1" opacity="0.6" />
        ))}
        {/* Canopy frame */}
        <path d="M 460,345 L 465,310 L 605,310 L 610,345" fill="none" stroke="#6B4226" strokeWidth="3" />
        {/* Canopy cloth */}
        <path d="M 455,310 Q 535,290 615,310" fill="#D4A870" stroke="#B89058" strokeWidth="2" />
        <path d="M 455,310 L 455,345" stroke="#6B4226" strokeWidth="2" />
        <path d="M 615,310 L 615,345" stroke="#6B4226" strokeWidth="2" />
        {/* Canopy top curve detail */}
        <path d="M 455,310 Q 535,295 615,310" fill="#C49860" opacity="0.5" />
        {/* Person on boat */}
        <ellipse cx="490" cy="340" rx="10" ry="6" fill="#F0C87A" />
        <rect x="482" y="320" width="16" height="22" fill="#4A6090" rx="3" />
        <ellipse cx="490" cy="320" rx="9" ry="9" fill="#F5D890" />
        {/* Oar */}
        <motion.line x1="500" y1="345" x2="468" y2="378"
          stroke="#7A5030" strokeWidth="3" strokeLinecap="round"
          animate={boatRowed ? { rotate: [-20, 20, -20] } : {}}
          transition={{ repeat: Infinity, duration: 1.2 }}
          style={{ transformOrigin: '500px 345px' }} />
        {/* Bow decoration */}
        <path d="M 625,348 Q 642,345 645,352 Q 642,358 625,355 Z" fill="#8B5A34" />
        {/* Reflection */}
        <path d="M 445,378 Q 535,388 625,378" fill="none" stroke="rgba(107,66,38,0.3)" strokeWidth="2" />
        {currentTaskIndex === 1 && !boatRowed && (
          <motion.text x="535" y="400" textAnchor="middle" fontSize="13" fill="#2E6040" fontWeight="bold"
            animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            点击划船！
          </motion.text>
        )}
      </motion.g>

      {/* Water reflections of pagoda */}
      <rect x="640" y="305" width="60" height="80" fill="#4A6880" opacity="0.15" />
    </svg>
  )
}
