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
      <defs>
        {/* Sky gradient — warm late-afternoon */}
        <linearGradient id="hutongSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7BB8E0" />
          <stop offset="55%" stopColor="#A8CEE8" />
          <stop offset="100%" stopColor="#D8EBEF" />
        </linearGradient>
        {/* Floor perspective gradient */}
        <linearGradient id="hutongFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B0A898" />
          <stop offset="100%" stopColor="#787068" />
        </linearGradient>
        {/* Left wall — 青砖 blue-gray brick */}
        <linearGradient id="brickLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4E5C60" />
          <stop offset="60%" stopColor="#6A7A7E" />
          <stop offset="100%" stopColor="#7A8C90" />
        </linearGradient>
        {/* Right wall */}
        <linearGradient id="brickRight" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7A8C90" />
          <stop offset="40%" stopColor="#6A7A7E" />
          <stop offset="100%" stopColor="#4E5C60" />
        </linearGradient>
        {/* Warm golden ambient on left wall face */}
        <linearGradient id="wallWarmLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C8A060" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#C8A060" stopOpacity="0" />
        </linearGradient>
        {/* Gate wood */}
        <linearGradient id="gateWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A2018" />
          <stop offset="40%" stopColor="#922820" />
          <stop offset="100%" stopColor="#5C1410" />
        </linearGradient>
        {/* Lantern glow radial */}
        <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD060" stopOpacity="0.7" />
          <stop offset="60%" stopColor="#FF8800" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FF6600" stopOpacity="0" />
        </radialGradient>
        {/* Stone drum gradient */}
        <linearGradient id="stoneDrum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C0B0A0" />
          <stop offset="100%" stopColor="#908070" />
        </linearGradient>
        {/* Roof tile */}
        <linearGradient id="roofTile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3C4444" />
          <stop offset="100%" stopColor="#505858" />
        </linearGradient>
        {/* Sun glow */}
        <radialGradient id="sunGlow" cx="90%" cy="5%" r="35%">
          <stop offset="0%" stopColor="#FFE080" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFE080" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ===== SKY ===== */}
      <rect width="800" height="500" fill="url(#hutongSky)" />
      <rect width="800" height="500" fill="url(#sunGlow)" />

      {/* Clouds */}
      <motion.g animate={{ x: [0, 18, 0] }} transition={{ repeat: Infinity, duration: 13, ease: 'easeInOut' }}>
        <ellipse cx="155" cy="55" rx="52" ry="18" fill="white" opacity="0.82" />
        <ellipse cx="188" cy="46" rx="36" ry="15" fill="white" opacity="0.82" />
        <ellipse cx="122" cy="50" rx="30" ry="13" fill="white" opacity="0.75" />
      </motion.g>
      <motion.g animate={{ x: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 17, ease: 'easeInOut' }}>
        <ellipse cx="630" cy="70" rx="46" ry="17" fill="white" opacity="0.72" />
        <ellipse cx="662" cy="62" rx="30" ry="13" fill="white" opacity="0.72" />
        <ellipse cx="600" cy="67" rx="24" ry="11" fill="white" opacity="0.65" />
      </motion.g>

      {/* ===== DISTANT ALLEY BACKGROUND (vanishing point ~400,155) ===== */}
      <polygon points="290,155 510,155 460,100 340,100" fill="#B8D8EC" />
      <polygon points="290,155 340,155 340,100 290,120" fill="#7A8888" opacity="0.6" />
      <polygon points="510,155 460,155 460,100 510,120" fill="#7A8888" opacity="0.6" />
      <rect x="348" y="120" width="104" height="100" fill="#C4B090" />
      <rect x="362" y="128" width="40" height="92" fill="url(#gateWood)" opacity="0.85" />
      <rect x="405" y="128" width="40" height="92" fill="url(#gateWood)" opacity="0.85" />
      <rect x="344" y="116" width="112" height="10" fill="#A09070" opacity="0.8" />
      <polygon points="286,156 514,156 500,140 300,140" fill="#404848" opacity="0.7" />
      {[0, 1, 2, 3].map(r =>
        [0, 1, 2].map(c => (
          <rect
            key={`fb-${r}-${c}`}
            x={290 + c * 40 + (r % 2) * 20}
            y={120 + r * 12}
            width="38"
            height="10"
            fill="none"
            stroke="#667070"
            strokeWidth="0.5"
            opacity="0.5"
          />
        ))
      )}

      {/* ===== LEFT WALL ===== */}
      <polygon points="0,88 290,152 290,500 0,500" fill="url(#brickLeft)" />
      <polygon points="0,88 290,152 290,500 0,500" fill="url(#wallWarmLeft)" />
      {Array.from({ length: 14 }).map((_, row) =>
        Array.from({ length: 7 }).map((_, col) => {
          const yBase = 95 + row * 30
          const xOff = (row % 2) * 22
          const x0 = col * 48 - xOff - row * 1.5
          return (
            <rect
              key={`lbrick-${row}-${col}`}
              x={x0}
              y={yBase}
              width="45"
              height="28"
              fill="none"
              stroke="#3C4848"
              strokeWidth="0.9"
              opacity="0.55"
              rx="0.5"
            />
          )
        })
      )}
      <polygon points="0,88 55,108 55,500 0,500" fill="rgba(0,0,0,0.22)" />

      {/* ===== RIGHT WALL ===== */}
      <polygon points="800,88 510,152 510,500 800,500" fill="url(#brickRight)" />
      {Array.from({ length: 14 }).map((_, row) =>
        Array.from({ length: 7 }).map((_, col) => {
          const yBase = 95 + row * 30
          const xOff = (row % 2) * 22
          const x0 = 515 + col * 48 + xOff + row * 1.5
          return (
            <rect
              key={`rbrick-${row}-${col}`}
              x={x0}
              y={yBase}
              width="45"
              height="28"
              fill="none"
              stroke="#3C4848"
              strokeWidth="0.9"
              opacity="0.55"
              rx="0.5"
            />
          )
        })
      )}
      <polygon points="800,88 745,108 745,500 800,500" fill="rgba(0,0,0,0.22)" />

      {/* ===== LEFT ROOF TILES ===== */}
      <polygon points="0,88 290,150 290,132 0,70" fill="url(#roofTile)" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={`ltile-${i}`}
          d={`M ${i * 21} ${70 + i * 1.5} Q ${i * 21 + 10.5} ${66 + i * 1.5} ${i * 21 + 21} ${70 + i * 1.5}`}
          fill="#2E3838"
          stroke="#505858"
          strokeWidth="0.8"
        />
      ))}
      <path d="M 0,88 Q 28,78 58,92" fill="none" stroke="#2E3838" strokeWidth="3" strokeLinecap="round" />
      <path d="M 0,72 Q 32,62 62,76" fill="none" stroke="#3C4848" strokeWidth="2" strokeLinecap="round" />

      {/* ===== RIGHT ROOF TILES ===== */}
      <polygon points="800,88 510,150 510,132 800,70" fill="url(#roofTile)" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path
          key={`rtile-${i}`}
          d={`M ${510 + i * 21} ${132 + i * 1.5} Q ${510 + i * 21 + 10.5} ${128 + i * 1.5} ${510 + i * 21 + 21} ${132 + i * 1.5}`}
          fill="#2E3838"
          stroke="#505858"
          strokeWidth="0.8"
        />
      ))}
      <path d="M 800,88 Q 772,78 742,92" fill="none" stroke="#2E3838" strokeWidth="3" strokeLinecap="round" />
      <path d="M 800,72 Q 768,62 738,76" fill="none" stroke="#3C4848" strokeWidth="2" strokeLinecap="round" />

      {/* ===== STONE FLOOR — perspective paving ===== */}
      <polygon points="0,500 800,500 510,190 290,190" fill="url(#hutongFloor)" />
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(i => (
        <line
          key={`fl-${i}`}
          x1={400 + i * 110}
          y1={190}
          x2={400 + i * 520}
          y2={620}
          stroke="#5A5248"
          strokeWidth="0.9"
          opacity="0.38"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map(i => {
        const y = 210 + i * 58
        const spread = 30 + i * 118
        return (
          <line
            key={`fh-${i}`}
            x1={400 - spread}
            y1={y}
            x2={400 + spread}
            y2={y}
            stroke="#5A5248"
            strokeWidth="0.8"
            opacity="0.32"
          />
        )
      })}
      <ellipse cx="360" cy="350" rx="22" ry="9" fill="rgba(0,0,0,0.07)" />
      <ellipse cx="450" cy="420" rx="18" ry="7" fill="rgba(0,0,0,0.06)" />

      {/* ===== LEFT GATE — 门楼 (foreground) ===== */}
      <rect x="18" y="238" width="195" height="262" fill="#C4AD88" />
      <rect x="13" y="230" width="205" height="26" fill="#B09870" />
      <rect x="26" y="234" width="178" height="16" fill="none" stroke="#8A7050" strokeWidth="1.8" rx="2" />
      {[40, 65, 90, 115, 140, 165].map(x => (
        <rect key={x} x={x} y="236" width="14" height="12" fill="none" stroke="#8A7050" strokeWidth="1" rx="1" />
      ))}
      <text x="116" y="247" textAnchor="middle" fontSize="10" fill="#7A6040" fontFamily="serif" fontWeight="bold">
        壽
      </text>
      {/* Door frame jambs */}
      <rect x="25" y="256" width="14" height="244" fill="#B0A080" />
      <rect x="192" y="256" width="14" height="244" fill="#B0A080" />
      {/* Gate door panels */}
      <rect x="39" y="256" width="78" height="244" fill="url(#gateWood)" />
      <rect x="117" y="256" width="78" height="244" fill="url(#gateWood)" />
      {/* Door panel relief */}
      <rect x="46" y="263" width="64" height="108" fill="none" stroke="#5A1410" strokeWidth="2.5" rx="2" />
      <rect x="50" y="267" width="56" height="100" fill="rgba(0,0,0,0.12)" rx="1" />
      <rect x="46" y="380" width="64" height="112" fill="none" stroke="#5A1410" strokeWidth="2.5" rx="2" />
      <rect x="50" y="384" width="56" height="104" fill="rgba(0,0,0,0.12)" rx="1" />
      <rect x="124" y="263" width="64" height="108" fill="none" stroke="#5A1410" strokeWidth="2.5" rx="2" />
      <rect x="128" y="267" width="56" height="100" fill="rgba(0,0,0,0.12)" rx="1" />
      <rect x="124" y="380" width="64" height="112" fill="none" stroke="#5A1410" strokeWidth="2.5" rx="2" />
      <rect x="128" y="384" width="56" height="104" fill="rgba(0,0,0,0.12)" rx="1" />
      {/* Door knockers */}
      <circle cx="108" cy="358" r="9" fill="#D4A820" stroke="#A87C10" strokeWidth="1.5" />
      <circle cx="108" cy="358" r="5" fill="none" stroke="#A87C10" strokeWidth="2.5" />
      <circle cx="108" cy="355" r="2" fill="#C09010" />
      <circle cx="126" cy="358" r="9" fill="#D4A820" stroke="#A87C10" strokeWidth="1.5" />
      <circle cx="126" cy="358" r="5" fill="none" stroke="#A87C10" strokeWidth="2.5" />
      <circle cx="126" cy="355" r="2" fill="#C09010" />
      {/* Stone door sill */}
      <rect x="18" y="490" width="195" height="10" fill="#A09080" rx="1" />
      {/* Stone door drums — 门墩 */}
      <rect x="22" y="462" width="38" height="38" fill="url(#stoneDrum)" rx="4" />
      <ellipse cx="41" cy="462" rx="20" ry="9" fill="#C0B0A0" />
      <ellipse cx="41" cy="462" rx="14" ry="6" fill="#A09080" />
      <rect x="28" y="456" width="26" height="8" fill="#B0A090" rx="2" />
      <rect x="185" y="462" width="38" height="38" fill="url(#stoneDrum)" rx="4" />
      <ellipse cx="204" cy="462" rx="20" ry="9" fill="#C0B0A0" />
      <ellipse cx="204" cy="462" rx="14" ry="6" fill="#A09080" />
      <rect x="190" y="456" width="26" height="8" fill="#B0A090" rx="2" />
      {/* Worn step */}
      <rect x="30" y="498" width="172" height="6" fill="#9A9080" rx="1" />

      {/* ===== RIGHT GATE (mid-ground) ===== */}
      <rect x="598" y="268" width="162" height="232" fill="#C4AD88" />
      <rect x="594" y="260" width="170" height="20" fill="#B09870" />
      <rect x="608" y="264" width="142" height="14" fill="none" stroke="#8A7050" strokeWidth="1.4" rx="2" />
      <rect x="605" y="280" width="70" height="220" fill="url(#gateWood)" opacity="0.92" />
      <rect x="679" y="280" width="70" height="220" fill="url(#gateWood)" opacity="0.92" />
      <rect x="611" y="286" width="58" height="90" fill="none" stroke="#5A1410" strokeWidth="2" rx="2" />
      <rect x="685" y="286" width="58" height="90" fill="none" stroke="#5A1410" strokeWidth="2" rx="2" />
      <circle cx="672" cy="336" r="6" fill="#D4A820" stroke="#A87C10" strokeWidth="1.2" />
      <circle cx="672" cy="336" r="3.5" fill="none" stroke="#A87C10" strokeWidth="1.8" />
      <circle cx="692" cy="336" r="6" fill="#D4A820" stroke="#A87C10" strokeWidth="1.2" />
      <circle cx="692" cy="336" r="3.5" fill="none" stroke="#A87C10" strokeWidth="1.8" />

      {/* ===== POTTED CHRYSANTHEMUMS at left gate ===== */}
      <rect x="220" y="456" width="32" height="26" fill="#9B5C2A" rx="3" />
      <ellipse cx="236" cy="456" rx="22" ry="9" fill="#7A4418" />
      <ellipse cx="236" cy="451" rx="20" ry="7" fill="#5C3810" />
      <ellipse cx="236" cy="436" rx="24" ry="20" fill="#2D7A18" opacity="0.88" />
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => {
        const rad = (a * Math.PI) / 180
        return (
          <ellipse
            key={i}
            cx={236 + Math.cos(rad) * 15}
            cy={436 + Math.sin(rad) * 11}
            rx="7"
            ry="4"
            fill="#F0C820"
            transform={`rotate(${a}, ${236 + Math.cos(rad) * 15}, ${436 + Math.sin(rad) * 11})`}
            opacity="0.92"
          />
        )
      })}
      <circle cx="236" cy="436" r="6" fill="#E0A010" />
      <rect x="258" y="472" width="24" height="20" fill="#9B5C2A" rx="2" />
      <ellipse cx="270" cy="472" rx="16" ry="7" fill="#7A4418" />
      <ellipse cx="270" cy="460" rx="18" ry="15" fill="#2D7A18" opacity="0.8" />
      {[0, 60, 120, 180, 240, 300].map((a, i) => {
        const rad = (a * Math.PI) / 180
        return (
          <ellipse
            key={i}
            cx={270 + Math.cos(rad) * 11}
            cy={460 + Math.sin(rad) * 8}
            rx="5"
            ry="3"
            fill="#FF7040"
            transform={`rotate(${a}, ${270 + Math.cos(rad) * 11}, ${460 + Math.sin(rad) * 8})`}
            opacity="0.9"
          />
        )
      })}
      <circle cx="270" cy="460" r="4" fill="#E05020" />

      {/* ===== LANTERN WIRE across alley ===== */}
      <path
        d="M 35,132 Q 180,155 400,160 Q 610,155 760,138"
        fill="none"
        stroke="#2A2A2A"
        strokeWidth="1.6"
        opacity="0.65"
      />
      <path
        d="M 35,140 Q 200,162 400,168 Q 600,162 760,146"
        fill="none"
        stroke="#2A2A2A"
        strokeWidth="1"
        opacity="0.4"
      />

      {/* Small background lanterns */}
      {[
        { x: 210, y: 155 },
        { x: 320, y: 158 },
        { x: 500, y: 158 },
        { x: 610, y: 154 },
      ].map((pos, i) => (
        <g key={`sl-${i}`}>
          <line x1={pos.x} y1={pos.y - 2} x2={pos.x} y2={pos.y + 12} stroke="#2A2A2A" strokeWidth="1" />
          <ellipse cx={pos.x} cy={pos.y + 16} rx="7" ry="3.5" fill="#B01800" />
          <path
            d={`M ${pos.x - 9},${pos.y + 16} Q ${pos.x - 12},${pos.y + 26} ${pos.x - 9},${pos.y + 36} Q ${pos.x},${pos.y + 40} ${pos.x + 9},${pos.y + 36} Q ${pos.x + 12},${pos.y + 26} ${pos.x + 9},${pos.y + 16} Q ${pos.x},${pos.y + 12} ${pos.x - 9},${pos.y + 16} Z`}
            fill="#DD2200"
          />
          {[-6, 0, 6].map(rx => (
            <line
              key={rx}
              x1={pos.x + rx}
              y1={pos.y + 16}
              x2={pos.x + rx}
              y2={pos.y + 36}
              stroke="#AA1800"
              strokeWidth="0.8"
              opacity="0.6"
            />
          ))}
          <ellipse cx={pos.x} cy={pos.y + 36} rx="7" ry="3.5" fill="#B01800" />
          {[-3, 0, 3].map(tx => (
            <line
              key={tx}
              x1={pos.x + tx}
              y1={pos.y + 39}
              x2={pos.x + tx}
              y2={pos.y + 48}
              stroke="#CC8800"
              strokeWidth="1.2"
              opacity="0.75"
            />
          ))}
        </g>
      ))}

      {/* ===== MAIN INTERACTIVE LANTERN — Task 0 ===== */}
      <motion.g
        onClick={handleLanternClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.1 } : {}}
        animate={currentTaskIndex === 0 && !lanternHung ? { y: [0, -9, 0] } : {}}
        transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
      >
        {/* Hanging wire */}
        <line
          x1="116"
          y1="230"
          x2="116"
          y2={lanternHung ? 255 : 295}
          stroke="#2A2A2A"
          strokeWidth="1.6"
        />

        {/* Glow aura when lit */}
        {lanternHung && (
          <ellipse cx="116" cy="305" rx="55" ry="55" fill="url(#lanternGlow)" opacity="0.85" />
        )}

        {/* Lantern body group */}
        <g transform={`translate(116, ${lanternHung ? 298 : 338})`}>
          {/* Top metal cap */}
          <rect x="-4" y="-28" width="8" height="6" fill="#AA8820" rx="1" />
          <ellipse cx="0" cy="-22" rx="16" ry="7" fill="#B09828" />
          <ellipse cx="0" cy="-22" rx="12" ry="5" fill="#C8A830" />
          {/* Main body */}
          <path
            d="M -18,-18 C -26,-6 -26,6 -18,18 Q 0,28 18,18 C 26,6 26,-6 18,-18 Q 0,-28 -18,-18 Z"
            fill={lanternHung ? '#FF2800' : '#CC2000'}
          />
          {/* Inner highlight */}
          <path
            d="M -10,-20 C -16,-10 -16,10 -10,20 Q 0,24 10,20 C 16,10 16,-10 10,-20 Q 0,-24 -10,-20 Z"
            fill={lanternHung ? '#FF5030' : '#DD2A10'}
            opacity="0.5"
          />
          {/* Vertical ribs */}
          {[-12, -6, 0, 6, 12].map(rx => (
            <line
              key={rx}
              x1={rx}
              y1="-18"
              x2={rx}
              y2="18"
              stroke={lanternHung ? '#FF8040' : '#AA1800'}
              strokeWidth="1.4"
              opacity="0.55"
            />
          ))}
          {/* Horizontal middle rib */}
          <path
            d="M -22,0 Q 0,4 22,0"
            fill="none"
            stroke={lanternHung ? '#FF6030' : '#AA1800'}
            strokeWidth="1"
            opacity="0.5"
          />
          {/* 福 character */}
          <text
            x="0"
            y="7"
            textAnchor="middle"
            fontSize="16"
            fill={lanternHung ? '#FFE060' : '#FF8040'}
            fontFamily="serif"
            fontWeight="bold"
          >
            福
          </text>
          {/* Bottom cap */}
          <ellipse cx="0" cy="22" rx="16" ry="7" fill="#B09828" />
          <ellipse cx="0" cy="22" rx="12" ry="5" fill="#C8A830" />
          {/* Tassel strands */}
          {[-5, -2, 1, 4].map((tx, ti) => (
            <line
              key={tx}
              x1={tx}
              y1="28"
              x2={tx + (ti % 2 === 0 ? 1.5 : -1)}
              y2="52"
              stroke="#CC8800"
              strokeWidth="1.4"
              opacity="0.85"
            />
          ))}
          {/* Tassel end knot */}
          <ellipse cx="0" cy="53" rx="5" ry="3" fill="#AA7010" opacity="0.7" />
        </g>

        {/* Tap hint */}
        {!lanternHung && currentTaskIndex === 0 && (
          <motion.text
            x="116"
            y="405"
            textAnchor="middle"
            fontSize="13"
            fill="#CC1800"
            fontWeight="bold"
            fontFamily="sans-serif"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >
            点击挂灯笼！
          </motion.text>
        )}
      </motion.g>

      {/* ===== BICYCLE (decorative) ===== */}
      <g transform="translate(558, 388)" opacity="0.78">
        <circle cx="0" cy="32" r="22" fill="none" stroke="#707070" strokeWidth="3" />
        <circle cx="44" cy="32" r="22" fill="none" stroke="#707070" strokeWidth="3" />
        {[0, 60, 120].map(a => {
          const rad = (a * Math.PI) / 180
          return (
            <g key={a}>
              <line
                x1={Math.cos(rad) * 20}
                y1={32 + Math.sin(rad) * 20}
                x2={-Math.cos(rad) * 20}
                y2={32 - Math.sin(rad) * 20}
                stroke="#909090"
                strokeWidth="1"
              />
              <line
                x1={44 + Math.cos(rad) * 20}
                y1={32 + Math.sin(rad) * 20}
                x2={44 - Math.cos(rad) * 20}
                y2={32 - Math.sin(rad) * 20}
                stroke="#909090"
                strokeWidth="1"
              />
            </g>
          )
        })}
        <line x1="0" y1="32" x2="22" y2="10" stroke="#686868" strokeWidth="2.8" />
        <line x1="22" y1="10" x2="44" y2="32" stroke="#686868" strokeWidth="2.8" />
        <line x1="22" y1="10" x2="22" y2="-4" stroke="#686868" strokeWidth="2.8" />
        <line x1="15" y1="-5" x2="29" y2="-5" stroke="#585858" strokeWidth="3.2" />
        <line x1="14" y1="-7" x2="14" y2="-1" stroke="#686868" strokeWidth="2" />
        <line x1="30" y1="-7" x2="30" y2="-1" stroke="#686868" strokeWidth="2" />
        <line x1="22" y1="10" x2="36" y2="14" stroke="#686868" strokeWidth="2.2" />
        <line x1="30" y1="9" x2="44" y2="13" stroke="#888" strokeWidth="2.5" />
        <rect x="-14" y="15" width="14" height="10" fill="none" stroke="#887060" strokeWidth="1.5" rx="1" />
      </g>

      {/* ===== CAT — Task 1 ===== */}
      <motion.g
        transform="translate(490, 392)"
        onClick={handleCatClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 1 ? { scale: 1.13 } : {}}
        animate={currentTaskIndex === 1 && !catFed ? { rotate: [0, 4, -4, 0] } : {}}
        transition={{ repeat: Infinity, duration: 2.2 }}
      >
        {/* Shadow */}
        <ellipse cx="0" cy="80" rx="30" ry="8" fill="rgba(0,0,0,0.18)" />
        {/* Body */}
        <ellipse cx="0" cy="58" rx="28" ry="24" fill={catFed ? '#F0B050' : '#EAE0CC'} />
        <ellipse cx="0" cy="62" rx="18" ry="18" fill={catFed ? '#F8C870' : '#F8F4EC'} opacity="0.6" />
        {/* Head */}
        <circle cx="0" cy="22" r="24" fill={catFed ? '#F0B050' : '#EAE0CC'} />
        <ellipse cx="0" cy="26" rx="16" ry="14" fill={catFed ? '#F8C870' : '#F8F4EC'} opacity="0.55" />
        {/* Ears */}
        <polygon points="-22,6 -14,-16 -2,5" fill={catFed ? '#F0B050' : '#EAE0CC'} />
        <polygon points="-18,4 -14,-10 -4,4" fill="#F0A0A0" opacity="0.8" />
        <polygon points="22,6 14,-16 2,5" fill={catFed ? '#F0B050' : '#EAE0CC'} />
        <polygon points="18,4 14,-10 4,4" fill="#F0A0A0" opacity="0.8" />
        {/* Eyes */}
        <ellipse cx="-9" cy="18" rx="5" ry={catFed ? 2.5 : 6} fill="#3A7010" />
        <ellipse cx="9" cy="18" rx="5" ry={catFed ? 2.5 : 6} fill="#3A7010" />
        <ellipse cx="-9" cy="18" rx="2" ry={catFed ? 1.5 : 4.5} fill="#111" />
        <ellipse cx="9" cy="18" rx="2" ry={catFed ? 1.5 : 4.5} fill="#111" />
        <circle cx="-7.5" cy="15.5" r="1.2" fill="white" />
        <circle cx="10.5" cy="15.5" r="1.2" fill="white" />
        {/* Nose */}
        <path d="M -3,26 L 3,26 L 0,29 Z" fill="#FF9090" />
        {/* Mouth */}
        <path
          d={catFed ? 'M -6,30 Q 0,36 6,30' : 'M -5,30 Q -2,34 0,30 Q 2,34 5,30'}
          fill="none"
          stroke="#BB6060"
          strokeWidth="1.4"
        />
        {/* Whiskers */}
        <line x1="-26" y1="25" x2="-6" y2="27" stroke="#AAA" strokeWidth="1.1" />
        <line x1="-26" y1="29" x2="-6" y2="29" stroke="#AAA" strokeWidth="1.1" />
        <line x1="-26" y1="33" x2="-6" y2="31" stroke="#AAA" strokeWidth="1.1" />
        <line x1="26" y1="25" x2="6" y2="27" stroke="#AAA" strokeWidth="1.1" />
        <line x1="26" y1="29" x2="6" y2="29" stroke="#AAA" strokeWidth="1.1" />
        <line x1="26" y1="33" x2="6" y2="31" stroke="#AAA" strokeWidth="1.1" />
        {/* Tail */}
        <path
          d={catFed ? 'M 24,64 Q 58,44 52,18' : 'M 24,64 Q 58,58 54,42'}
          fill="none"
          stroke={catFed ? '#F0B050' : '#EAE0CC'}
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d={catFed ? 'M 50,20 Q 52,15 55,14' : 'M 52,44 Q 54,38 56,36'}
          fill="none"
          stroke={catFed ? '#C88030' : '#C8B898'}
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Paws */}
        <ellipse cx="-16" cy="78" rx="11" ry="6" fill={catFed ? '#F0B050' : '#EAE0CC'} />
        <ellipse cx="16" cy="78" rx="11" ry="6" fill={catFed ? '#F0B050' : '#EAE0CC'} />
        {[-20, -16, -12].map(px => (
          <line key={px} x1={px} y1="75" x2={px} y2="81" stroke="#C8B898" strokeWidth="0.8" opacity="0.6" />
        ))}
        {[12, 16, 20].map(px => (
          <line key={px} x1={px} y1="75" x2={px} y2="81" stroke="#C8B898" strokeWidth="0.8" opacity="0.6" />
        ))}

        {/* Fish reward when fed */}
        <AnimatePresence>
          {catFed && (
            <motion.g
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: -12 }}
              exit={{ opacity: 0 }}
            >
              <ellipse cx="0" cy="-22" rx="14" ry="8" fill="#60A8E0" />
              <polygon points="14,-22 24,-16 24,-28" fill="#4898D0" />
              <circle cx="-6" cy="-23" r="2" fill="#1A4060" />
              <path d="M -8,-20 Q 0,-18 8,-20" fill="none" stroke="#2A6898" strokeWidth="1" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* Tap hint */}
        {currentTaskIndex === 1 && !catFed && (
          <motion.text
            x="0"
            y="100"
            textAnchor="middle"
            fontSize="13"
            fill="#CC4400"
            fontWeight="bold"
            fontFamily="sans-serif"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >
            喂小猫！
          </motion.text>
        )}
      </motion.g>

      {/* ===== COMPLETION BANNER ===== */}
      {lanternHung && currentTaskIndex >= 1 && (
        <motion.g initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
          <rect x="255" y="55" width="290" height="40" fill="rgba(255,255,255,0.88)" rx="20" />
          <text
            x="400"
            y="80"
            textAnchor="middle"
            fontSize="16"
            fill="#CC1800"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            灯笼挂好啦，喜气洋洋！
          </text>
        </motion.g>
      )}
    </svg>
  )
}
