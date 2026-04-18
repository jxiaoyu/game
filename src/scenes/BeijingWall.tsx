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
        <linearGradient id="wallSky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A6A9A" />
          <stop offset="50%" stopColor="#8AAAC8" />
          <stop offset="100%" stopColor="#B8CCE0" />
        </linearGradient>
        <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7880A8" />
          <stop offset="100%" stopColor="#9098C0" />
        </linearGradient>
        <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A6050" />
          <stop offset="100%" stopColor="#5A7060" />
        </linearGradient>
        <linearGradient id="mtnNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A5040" />
          <stop offset="100%" stopColor="#2A4030" />
        </linearGradient>
        <linearGradient id="stoneTower" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A7A68" />
          <stop offset="100%" stopColor="#6A5A48" />
        </linearGradient>
        <linearGradient id="stoneWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9A8A78" />
          <stop offset="100%" stopColor="#7A6A58" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="800" height="500" fill="url(#wallSky2)" />

      {/* Dramatic clouds */}
      {[
        { cx: 600, cy: 60, rx: 120, ry: 35, op: 0.7 },
        { cx: 680, cy: 45, rx: 80, ry: 28, op: 0.65 },
        { cx: 540, cy: 72, rx: 70, ry: 25, op: 0.6 },
        { cx: 150, cy: 80, rx: 90, ry: 30, op: 0.55 },
        { cx: 220, cy: 65, rx: 60, ry: 22, op: 0.5 },
      ].map((c, i) => (
        <motion.ellipse key={i} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry}
          fill="white" opacity={c.op}
          animate={{ cx: [c.cx, c.cx + 15, c.cx] }} transition={{ repeat: Infinity, duration: 12 + i * 3 }} />
      ))}

      {/* === MOUNTAINS (4 layers) === */}
      {/* Farthest - blue-purple */}
      <path d="M 0,220 Q 100,140 200,170 Q 300,130 400,155 Q 500,125 600,150 Q 700,130 800,160 L 800,280 L 0,280 Z"
        fill="url(#mtnFar)" opacity="0.55" />
      {/* Far-mid */}
      <path d="M 0,250 Q 80,180 180,210 Q 280,175 380,200 Q 480,175 580,195 Q 680,170 800,200 L 800,310 L 0,310 Z"
        fill="#607888" opacity="0.6" />
      {/* Mid */}
      <path d="M 0,280 Q 100,220 220,248 Q 340,215 460,240 Q 580,215 700,238 Q 760,228 800,240 L 800,340 L 0,340 Z"
        fill="url(#mtnMid)" opacity="0.75" />
      {/* Near hills */}
      <path d="M 0,310 Q 120,265 260,290 Q 380,268 500,288 Q 620,265 760,282 L 800,290 L 800,380 L 0,380 Z"
        fill="url(#mtnNear)" opacity="0.85" />

      {/* Pine trees on mountains */}
      {[120, 180, 560, 630, 690].map((x, i) => {
        const y = 268 + (i % 3) * 8
        return (
          <g key={i} transform={`translate(${x},${y})`} opacity="0.7">
            <rect x="-2" y="-8" width="4" height="12" fill="#3A3020" />
            <polygon points="0,-30 -12,0 12,0" fill="#2A5028" />
            <polygon points="0,-20 -10,4 10,4" fill="#3A6030" />
          </g>
        )
      })}

      {/* === GREAT WALL (distant, snaking across mountains) === */}
      {/* Wall trace in distance */}
      <path d="M 0,258 Q 100,232 200,248 Q 300,228 400,242 Q 500,225 600,238 Q 700,222 800,235"
        fill="none" stroke="#8A7A60" strokeWidth="8" opacity="0.6" />
      {/* Distant watchtowers */}
      {[100, 250, 400, 560, 700].map((x, i) => {
        const y = 240 - i * 2
        return (
          <g key={i} transform={`translate(${x},${y}) scale(${0.6})`} opacity="0.55">
            <rect x="-10" y="-30" width="20" height="40" fill="#8A7A60" />
            <rect x="-14" y="-36" width="28" height="8" fill="#6A5A48" />
            {[-10, -2, 8].map(bx => (
              <rect key={bx} x={bx} y="-36" width="5" height="10" fill="#5A4A38" />
            ))}
          </g>
        )
      })}

      {/* === FOREGROUND WALL BODY === */}
      <rect x="0" y="330" width="800" height="90" fill="url(#stoneWall)" />
      {/* Stone block pattern */}
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 16 }).map((_, col) => {
          const xOff = (row % 2) * 26
          return (
            <rect key={`wb-${row}-${col}`}
              x={col * 52 + xOff - 10} y={332 + row * 15} width="50" height="13"
              fill="none" stroke="#6A5A45" strokeWidth="1" opacity="0.5" rx="1" />
          )
        })
      )}
      {/* Wall top surface */}
      <rect x="0" y="325" width="800" height="8" fill="#B0A088" />

      {/* === BATTLEMENTS/MERLONS (top of wall) === */}
      {Array.from({ length: 20 }).map((_, i) => (
        <g key={i}>
          <rect x={i * 40} y="295" width="26" height="32" fill="url(#stoneWall)" />
          {/* Merlon bricks */}
          <rect x={i * 40} y="297" width="26" height="12" fill="none" stroke="#6A5A45" strokeWidth="1" opacity="0.5" />
          <rect x={i * 40} y="311" width="26" height="14" fill="none" stroke="#6A5A45" strokeWidth="1" opacity="0.5" />
        </g>
      ))}

      {/* === MAIN WATCHTOWER (right side) === */}
      <rect x="560" y="160" width="180" height="170" fill="url(#stoneTower)" />
      {/* Tower stone courses */}
      {Array.from({ length: 9 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) => {
          const xOff = (row % 2) * 18
          return (
            <rect key={`t-${row}-${col}`}
              x={563 + col * 36 + xOff} y={163 + row * 18} width="34" height="16"
              fill="none" stroke="#5A4A38" strokeWidth="1" opacity="0.4" />
          )
        })
      )}
      {/* Tower battlements */}
      {[565, 600, 635, 670, 705, 720].map(x => (
        <rect key={x} x={x} y="142" width="22" height="22" fill="url(#stoneTower)" />
      ))}
      <rect x="556" y="160" width="192" height="8" fill="#9A8A70" />
      {/* Arrow slits */}
      {[580, 620, 660, 700].map(x => (
        <rect key={x} x={x} y="195" width="10" height="28" fill="#3A2A18" rx="2" />
      ))}
      {[580, 620, 660, 700].map(x => (
        <rect key={x} x={x} y="240" width="10" height="28" fill="#3A2A18" rx="2" />
      ))}
      {[580, 620, 660, 700].map(x => (
        <rect key={x} x={x} y="285" width="10" height="28" fill="#3A2A18" rx="2" />
      ))}
      {/* Archway */}
      <path d="M 616,330 Q 616,295 650,295 Q 684,295 684,330" fill="#2A1A0A" />
      <rect x="616" y="328" width="68" height="32" fill="#2A1A0A" />

      {/* === STONE STEPS === */}
      {[0, 1, 2, 3, 4].map(i => (
        <rect key={i} x={560 + i * 8} y={415 + i * 10} width={240 - i * 16} height={12} fill="#9A8878" rx="1" />
      ))}

      {/* === MISSING BRICK SECTION (Task 0) === */}
      <motion.g onClick={handleBrickClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.08 } : {}}>
        {!wallFixed ? (
          <g>
            {/* Gap in wall — rough edges */}
            <rect x="250" y="310" width="110" height="65" fill="#B8CCDC" opacity="0.6" />
            {/* Crumbled brick pieces at bottom */}
            {[258, 272, 290, 308, 325, 342].map((x, i) => (
              <rect key={i} x={x} y={365 + i % 2 * 6} width={10 + i % 3 * 4} height={8 + i % 2 * 4}
                fill="#9A8878" rx="1" transform={`rotate(${-15 + i * 8},${x + 5},${368})`} opacity="0.7" />
            ))}
            {/* Animated brick floating */}
            <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <rect x="285" y="285" width="42" height="22" fill="#9A8878" rx="2" />
              <rect x="289" y="287" width="34" height="8" fill="none" stroke="#7A6858" strokeWidth="1" opacity="0.5" />
              <rect x="289" y="297" width="34" height="10" fill="none" stroke="#7A6858" strokeWidth="1" opacity="0.5" />
              <text x="306" y="302" textAnchor="middle" fontSize="10" fill="#5A4A38">砖</text>
            </motion.g>
            {currentTaskIndex === 0 && (
              <motion.text x="305" y="280" textAnchor="middle" fontSize="14" fill="#4527A0" fontWeight="bold"
                animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                修补缺口！
              </motion.text>
            )}
          </g>
        ) : (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Fixed wall section — matching stone pattern */}
            <rect x="250" y="310" width="110" height="65" fill="#9A8A78" />
            {Array.from({ length: 4 }).map((_, row) =>
              Array.from({ length: 3 }).map((_, col) => {
                const xOff = (row % 2) * 18
                return (
                  <rect key={`fb-${row}-${col}`}
                    x={252 + col * 36 + xOff} y={312 + row * 15} width="34" height="13"
                    fill="none" stroke="#7A6858" strokeWidth="1" opacity="0.5" rx="1" />
                )
              })
            )}
          </motion.g>
        )}
      </motion.g>

      {/* === FLAG (Task 1) === */}
      <motion.g onClick={handleFlagClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.1 } : {}}>
        {/* Flagpole */}
        <rect x="645" y="100" width="6" height="65" fill="#6A5040" />
        <circle cx="648" cy="98" r="4" fill="#AA8830" />
        {/* Flag */}
        <motion.path
          d="M 651,102 L 710,115 L 651,128 Z"
          fill={flagWaved ? '#CC1111' : '#EE4444'}
          animate={flagWaved ? {
            d: [
              'M 651,102 L 710,115 L 651,128 Z',
              'M 651,102 L 718,110 L 651,128 Z',
              'M 651,102 L 706,118 L 651,128 Z',
              'M 651,102 L 720,112 L 651,128 Z',
            ]
          } : {}}
          transition={{ repeat: Infinity, duration: 0.7, ease: 'easeInOut' }}
        />
        {/* Stars on flag */}
        <circle cx="665" cy="112" r="3" fill="#FFD700" opacity={flagWaved ? 1 : 0.6} />
        {currentTaskIndex === 1 && !flagWaved && (
          <motion.text x="680" y="95" textAnchor="middle" fontSize="13" fill="#4527A0" fontWeight="bold"
            animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            挥旗！
          </motion.text>
        )}
      </motion.g>

      {/* === SOLDIER === */}
      <g transform="translate(520, 335)">
        {/* Body */}
        <rect x="-10" y="-40" width="20" height="35" fill="#8B0000" rx="3" />
        {/* Head */}
        <circle cx="0" cy="-48" r="12" fill="#F5D090" />
        {/* Helmet */}
        <path d="M -12,-48 Q -12,-65 0,-68 Q 12,-65 12,-48" fill="#8B0000" />
        <rect x="-14" y="-52" width="28" height="5" fill="#AA1010" />
        {/* Arms */}
        <rect x="-20" y="-38" width="10" height="24" fill="#8B0000" rx="3" />
        <rect x="10" y="-38" width="10" height="24" fill="#8B0000" rx="3" />
        {/* Spear */}
        <line x1="22" y1="-60" x2="22" y2="10" stroke="#6B4020" strokeWidth="3" />
        <polygon points="19,-62 22,-72 25,-62" fill="#A0A0A0" />
        {/* Legs */}
        <rect x="-8" y="-6" width="7" height="20" fill="#5A3010" rx="2" />
        <rect x="1" y="-6" width="7" height="20" fill="#5A3010" rx="2" />
        {/* Belt */}
        <rect x="-11" y="-12" width="22" height="5" fill="#6B4010" />
      </g>
    </svg>
  )
}
