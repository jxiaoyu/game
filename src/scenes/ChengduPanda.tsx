import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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
        <linearGradient id="pandaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8E8C8" />
          <stop offset="100%" stopColor="#A8D8A8" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5A9A40" />
          <stop offset="100%" stopColor="#3A7A28" />
        </linearGradient>
        <linearGradient id="platform" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B8904A" />
          <stop offset="100%" stopColor="#8A6830" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="800" height="500" fill="url(#pandaSky)" />

      {/* === BAMBOO FOREST (dense background) === */}
      {/* Back layer bamboo — thinner, lighter */}
      {[20, 55, 90, 130, 165, 195, 220, 650, 680, 715, 750, 780].map((x, i) => {
        const h = 300 + (i % 3) * 40
        const shade = ['#7AB870', '#6AAA60', '#5A9850'][i % 3]
        return (
          <g key={`bb-${i}`}>
            <rect x={x} y={80} width={i % 2 === 0 ? 10 : 8} height={h} fill={shade} opacity="0.7" rx="4" />
            {[130, 180, 230, 280].map(y => (
              <line key={y} x1={x} y1={y} x2={x + (i % 2 === 0 ? 10 : 8)} y2={y} stroke="#4A8848" strokeWidth="1.5" opacity="0.5" />
            ))}
            {/* Leaves */}
            {[100, 150, 200, 250].map((y, li) => (
              <ellipse key={li} cx={x + (li % 2 === 0 ? 18 : -10)} cy={y} rx="18" ry="5"
                fill={shade} opacity="0.65"
                transform={`rotate(${li % 2 === 0 ? -30 : 30},${x + (li % 2 === 0 ? 18 : -10)},${y})`} />
            ))}
          </g>
        )
      })}

      {/* Mid layer bamboo */}
      {[35, 75, 110, 155, 185, 665, 700, 735, 765].map((x, i) => {
        const h = 350 + (i % 2) * 30
        return (
          <g key={`bm-${i}`}>
            <rect x={x} y={50} width={12} height={h} fill="#4A8840" opacity="0.85" rx="5" />
            {[90, 140, 200, 260, 310].map(y => (
              <line key={y} x1={x} y1={y} x2={x + 12} y2={y} stroke="#3A7030" strokeWidth="2" opacity="0.6" />
            ))}
            {[80, 140, 200, 260].map((y, li) => (
              <g key={li}>
                <ellipse cx={x + (li % 2 === 0 ? 22 : -12)} cy={y} rx="22" ry="6"
                  fill="#5A9850" opacity="0.75"
                  transform={`rotate(${li % 2 === 0 ? -25 : 25},${x + (li % 2 === 0 ? 22 : -12)},${y})`} />
                <ellipse cx={x + (li % 2 === 0 ? -14 : 26)} cy={y + 12} rx="18" ry="5"
                  fill="#4A8840" opacity="0.65"
                  transform={`rotate(${li % 2 === 0 ? 20 : -20},${x + (li % 2 === 0 ? -14 : 26)},${y + 12})`} />
              </g>
            ))}
          </g>
        )
      })}

      {/* Ground */}
      <rect y="350" width="800" height="150" fill="url(#grass)" />
      {/* Grass texture */}
      {Array.from({ length: 30 }).map((_, i) => (
        <path key={i} d={`M ${20 + i * 26},350 Q ${23 + i * 26},338 ${26 + i * 26},350`}
          fill="none" stroke="#4A8830" strokeWidth="1.5" opacity="0.6" />
      ))}

      {/* === WOODEN PLATFORM === */}
      <rect x="280" y="310" width="280" height="50" fill="url(#platform)" rx="4" />
      {/* Platform planks */}
      {[0, 1, 2, 3, 4, 5, 6].map(i => (
        <line key={i} x1={290 + i * 38} y1="310" x2={290 + i * 38} y2="360" stroke="#7A5828" strokeWidth="1.5" opacity="0.5" />
      ))}
      {/* Platform supports */}
      <rect x="295" y="358" width="18" height="25" fill="#8A6030" />
      <rect x="530" y="358" width="18" height="25" fill="#8A6030" />
      <rect x="405" y="358" width="18" height="25" fill="#8A6030" />

      {/* === MAIN PANDA (sitting, center) === */}
      <g transform="translate(420, 230)">
        {/* Body */}
        <ellipse cx="0" cy="70" rx="60" ry="65" fill="white" />
        {/* Black belly patch */}
        <ellipse cx="0" cy="80" rx="30" ry="38" fill="#E8E8E8" opacity="0.5" />
        {/* Head */}
        <circle cx="0" cy="-5" r="55" fill="white" />
        {/* Ears */}
        <circle cx="-38" cy="-50" r="20" fill="#1A1A1A" />
        <circle cx="38" cy="-50" r="20" fill="#1A1A1A" />
        {/* Eye patches */}
        <ellipse cx="-18" cy="-12" rx="16" ry="18" fill="#1A1A1A" transform="rotate(-10,-18,-12)" />
        <ellipse cx="18" cy="-12" rx="16" ry="18" fill="#1A1A1A" transform="rotate(10,18,-12)" />
        {/* Eyes */}
        <circle cx="-18" cy="-12" r="7" fill="#2A4A00" />
        <circle cx="18" cy="-12" r="7" fill="#2A4A00" />
        <circle cx="-16" cy="-14" r="3" fill="#111" />
        <circle cx="20" cy="-14" r="3" fill="#111" />
        <circle cx="-14" cy="-16" r="1.5" fill="white" />
        <circle cx="22" cy="-16" r="1.5" fill="white" />
        {/* Nose */}
        <ellipse cx="0" cy="4" rx="10" ry="7" fill="#1A1A1A" />
        {/* Mouth */}
        <path d={pandaFed ? "M -8,10 Q 0,18 8,10" : "M -6,11 Q 0,15 6,11"} fill="none" stroke="#333" strokeWidth="2" />
        {/* Arms - black */}
        <ellipse cx="-52" cy="50" rx="18" ry="38" fill="#1A1A1A" transform="rotate(15,-52,50)" />
        <ellipse cx="52" cy="50" rx="18" ry="38" fill="#1A1A1A" transform="rotate(-15,52,50)" />
        {/* Legs */}
        <ellipse cx="-28" cy="125" rx="22" ry="18" fill="#1A1A1A" />
        <ellipse cx="28" cy="125" rx="22" ry="18" fill="#1A1A1A" />
        {/* Paws */}
        <ellipse cx="-50" cy="82" rx="14" ry="10" fill="#1A1A1A" />
        <ellipse cx="50" cy="82" rx="14" ry="10" fill="#1A1A1A" />

        {/* Bamboo being eaten */}
        {pandaFed && (
          <motion.g initial={{ x: -60, opacity: 0 }} animate={{ x: -28, opacity: 1 }}>
            <rect x="-28" y="20" width="8" height="60" fill="#5A9840" rx="4" />
            {[30, 45, 60].map(y => (
              <line key={y} x1="-28" y1={y} x2="-20" y2={y} stroke="#4A8030" strokeWidth="1.5" />
            ))}
          </motion.g>
        )}

        {/* Happy animation */}
        {pandaFed && (
          <motion.text x="0" y="-80" textAnchor="middle" fontSize="20"
            initial={{ opacity: 0, y: -60 }} animate={{ opacity: [1, 1, 0], y: [-80, -100, -110] }} transition={{ duration: 2 }}>
            好吃！
          </motion.text>
        )}
      </g>

      {/* === BAMBOO BUNDLE (Task 0, interactive) === */}
      <motion.g
        onClick={handleBambooClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.1 } : {}}
        animate={pandaFed ? { x: [0, 50, 90], opacity: [1, 1, 0] } : { rotate: [0, 2, -2, 0] }}
        transition={pandaFed ? { duration: 0.8 } : { repeat: Infinity, duration: 2.5 }}
        transform="translate(200, 330)"
      >
        {/* Bundle of bamboo stalks */}
        {[-12, -6, 0, 6, 12].map((offset, i) => (
          <g key={i}>
            <rect x={offset} y="-60" width="9" height="85" fill={['#5A9840', '#4A8830', '#6AAA50', '#4A8830', '#5A9840'][i]} rx="4" />
            {[-30, 0, 30].map(y => (
              <line key={y} x1={offset} y1={y} x2={offset + 9} y2={y} stroke="#3A7020" strokeWidth="1.5" />
            ))}
          </g>
        ))}
        {/* Tie */}
        <rect x="-16" y="-10" width="42" height="8" fill="#D4A050" rx="3" />
        {/* Leaves at top */}
        {[-15, -5, 5, 15].map((x, i) => (
          <ellipse key={i} cx={x} cy="-65" rx="12" ry="5"
            fill="#6AAA50" transform={`rotate(${i % 2 === 0 ? -25 : 25},${x},-65)`} opacity="0.9" />
        ))}
        {currentTaskIndex === 0 && !pandaFed && (
          <motion.text x="5" y="40" textAnchor="middle" fontSize="13" fill="#2E6020" fontWeight="bold"
            animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            送竹子！
          </motion.text>
        )}
      </motion.g>

      {/* === SLEEPING PANDA (Task 1) === */}
      <motion.g
        onClick={handleSleepingPandaClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.1 } : {}}
        transform="translate(610, 370)"
      >
        {pandaAwake ? (
          /* Awake panda — sitting up small */
          <g>
            <ellipse cx="0" cy="10" rx="32" ry="28" fill="white" />
            <circle cx="0" cy="-18" r="26" fill="white" />
            <circle cx="-18" cy="-32" r="10" fill="#1A1A1A" />
            <circle cx="18" cy="-32" r="10" fill="#1A1A1A" />
            <ellipse cx="-10" cy="-20" rx="9" ry="10" fill="#1A1A1A" />
            <ellipse cx="10" cy="-20" rx="9" ry="10" fill="#1A1A1A" />
            <circle cx="-10" cy="-20" r="4" fill="#2A4A00" />
            <circle cx="10" cy="-20" r="4" fill="#2A4A00" />
            <ellipse cx="0" cy="-10" rx="6" ry="4" fill="#1A1A1A" />
            <path d="M -5,-6 Q 0,-2 5,-6" fill="none" stroke="#333" strokeWidth="1.5" />
            <motion.text x="0" y="-55" textAnchor="middle" fontSize="16"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              哈欠！
            </motion.text>
          </g>
        ) : (
          /* Sleeping panda — lying on back */
          <g>
            <motion.g animate={{ y: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
              {/* Body lying down */}
              <ellipse cx="0" cy="0" rx="50" ry="28" fill="white" />
              {/* Head */}
              <circle cx="-35" cy="-8" r="28" fill="white" />
              {/* Ears */}
              <circle cx="-55" cy="-28" r="12" fill="#1A1A1A" />
              <circle cx="-20" cy="-32" r="12" fill="#1A1A1A" />
              {/* Eye patches - closed */}
              <ellipse cx="-42" cy="-14" rx="10" ry="10" fill="#1A1A1A" />
              <ellipse cx="-25" cy="-12" rx="10" ry="10" fill="#1A1A1A" />
              {/* Closed eyes (curved lines) */}
              <path d="M -48,-14 Q -42,-8 -36,-14" fill="none" stroke="white" strokeWidth="2" />
              <path d="M -31,-12 Q -25,-6 -19,-12" fill="none" stroke="white" strokeWidth="2" />
              {/* Arms up (cute sleeping pose) */}
              <ellipse cx="20" cy="-22" rx="14" ry="22" fill="#1A1A1A" transform="rotate(30,20,-22)" />
              <ellipse cx="38" cy="-14" rx="14" ry="22" fill="#1A1A1A" transform="rotate(-20,38,-14)" />
              {/* Legs */}
              <ellipse cx="-15" cy="22" rx="16" ry="12" fill="#1A1A1A" />
              <ellipse cx="15" cy="24" rx="16" ry="12" fill="#1A1A1A" />
            </motion.g>
            {/* Zzz cloud */}
            <motion.g animate={{ y: [0, -8, 0], opacity: [1, 0.6, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
              <text x="-10" y="-45" fontSize="18" fill="#A0C0D0" fontWeight="bold">z</text>
              <text x="2" y="-58" fontSize="14" fill="#B0D0E0" fontWeight="bold">z</text>
              <text x="12" y="-68" fontSize="10" fill="#C0D8E8" fontWeight="bold">z</text>
            </motion.g>
            {currentTaskIndex === 1 && (
              <motion.text x="0" y="50" textAnchor="middle" fontSize="13" fill="#2E6020" fontWeight="bold"
                animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                叫醒它！
              </motion.text>
            )}
          </g>
        )}
      </motion.g>

      {/* Dappled light */}
      {[{ x: 350, y: 200 }, { x: 480, y: 280 }, { x: 380, y: 320 }, { x: 500, y: 180 }].map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx="30" ry="15" fill="#E0F0C0" opacity="0.15" />
      ))}
    </svg>
  )
}
