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

  const skyTop = lightsOn ? '#0D1B3E' : '#87CEEB'
  const skyBot = lightsOn ? '#1A3560' : '#C5DFF0'
  const riverTop = lightsOn ? '#0A1628' : '#4A7A9B'
  const riverBot = lightsOn ? '#061020' : '#2A5A7A'
  const facadeA1 = lightsOn ? '#B8A060' : '#D4C49A'
  const facadeA2 = lightsOn ? '#8B7840' : '#A89060'
  const facadeB1 = lightsOn ? '#C0AA70' : '#DDD0A0'
  const facadeB2 = lightsOn ? '#9A8450' : '#B8A070'
  const windowFill = lightsOn ? '#FFD880' : '#B8C8D8'
  const windowFillB = lightsOn ? '#FFC860' : '#9AB0C0'
  const windowOpacity = lightsOn ? 0.95 : 0.7
  const corniceFill = lightsOn ? '#A89050' : '#C8A860'
  const corniceFillB = lightsOn ? '#A08840' : '#C0A858'

  return (
    <svg viewBox="0 0 800 500" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="waitanSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id="waitanRiver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={riverTop} />
          <stop offset="100%" stopColor={riverBot} />
        </linearGradient>
        <linearGradient id="facadeA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={facadeA1} />
          <stop offset="100%" stopColor={facadeA2} />
        </linearGradient>
        <linearGradient id="facadeB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={facadeB1} />
          <stop offset="100%" stopColor={facadeB2} />
        </linearGradient>
        <linearGradient id="hullGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CC2828" />
          <stop offset="100%" stopColor="#881818" />
        </linearGradient>
        <linearGradient id="deckGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8F4E8" />
          <stop offset="100%" stopColor="#DDD8C8" />
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE080" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFE080" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="promenadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lightsOn ? '#706858' : '#908878'} />
          <stop offset="100%" stopColor={lightsOn ? '#585048' : '#787068'} />
        </linearGradient>
      </defs>

      {/* ===== SKY ===== */}
      <rect width="800" height="500" fill="url(#waitanSky)" />

      {/* Sunset glow on horizon when transitioning */}
      {lightsOn && (
        <rect x="0" y="270" width="800" height="50" fill="rgba(180,80,20,0.12)" />
      )}

      {/* Day clouds */}
      {!lightsOn && (
        <>
          <motion.g
            animate={{ x: [0, 18, 0] }}
            transition={{ repeat: Infinity, duration: 14, ease: 'easeInOut' }}
          >
            <ellipse cx="500" cy="48" rx="62" ry="21" fill="white" opacity="0.82" />
            <ellipse cx="542" cy="40" rx="42" ry="17" fill="white" opacity="0.82" />
            <ellipse cx="468" cy="46" rx="32" ry="15" fill="white" opacity="0.72" />
          </motion.g>
          <motion.g
            animate={{ x: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 19, ease: 'easeInOut' }}
          >
            <ellipse cx="680" cy="68" rx="45" ry="16" fill="white" opacity="0.68" />
            <ellipse cx="714" cy="58" rx="30" ry="13" fill="white" opacity="0.65" />
          </motion.g>
        </>
      )}

      {/* Night stars */}
      {lightsOn &&
        [
          [500, 38], [558, 22], [622, 52], [682, 28], [724, 58],
          [548, 68], [592, 32], [652, 14], [702, 44], [742, 18],
          [576, 78], [638, 62], [720, 80], [480, 18], [530, 55],
        ].map(([x, y], i) => (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r="1.5"
            fill="white"
            opacity="0.8"
            animate={{ opacity: [0.8, 0.25, 0.8] }}
            transition={{ repeat: Infinity, duration: 1.8 + i * 0.28 }}
          />
        ))}

      {/* ===== PUDONG SKYLINE (far bank silhouette) ===== */}
      <g opacity={lightsOn ? 1 : 0.55}>
        {/* Generic tall buildings as base */}
        {[
          { x: 470, y: 195, w: 16, h: 115 },
          { x: 492, y: 210, w: 20, h: 100 },
          { x: 618, y: 185, w: 18, h: 125 },
          { x: 660, y: 200, w: 14, h: 110 },
          { x: 700, y: 175, w: 22, h: 135 },
          { x: 740, y: 192, w: 18, h: 118 },
          { x: 765, y: 205, w: 24, h: 105 },
        ].map((b, i) => (
          <rect
            key={i}
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            fill={lightsOn ? '#2A3F58' : '#6A80A0'}
          />
        ))}

        {/* Oriental Pearl Tower */}
        <rect x="520" y="170" width="9" height="140" fill={lightsOn ? '#3A5070' : '#7888A8'} />
        {/* Lower sphere */}
        <circle cx="524" cy="235" r="22" fill={lightsOn ? '#FF3380' : '#8090A8'} opacity={lightsOn ? 0.75 : 1} />
        {/* Upper sphere */}
        <circle cx="524" cy="185" r="15" fill={lightsOn ? '#FF3380' : '#8090A8'} opacity={lightsOn ? 0.65 : 1} />
        {/* Spire */}
        <rect x="521" y="130" width="6" height="56" fill={lightsOn ? '#3A5070' : '#7888A8'} />
        <polygon points="524,115 521,132 527,132" fill={lightsOn ? '#4A6080' : '#8898A8'} />

        {/* Jin Mao Tower */}
        <rect x="566" y="148" width="24" height="162" fill={lightsOn ? '#354868' : '#708098'} />
        {/* Tiered top */}
        {[0, 1, 2, 3, 4].map(i => (
          <rect
            key={i}
            x={566 + i * 1.5}
            y={148 - i * 10}
            width={24 - i * 3}
            height={10}
            fill={lightsOn ? '#405878' : '#7888A0'}
          />
        ))}
        <rect x="575" y="108" width="6" height="40" fill={lightsOn ? '#354868' : '#6878A0'} />

        {/* Shanghai Tower (twisted profile simplified) */}
        <path
          d="M 608,310 L 616,138 L 624,310 Z"
          fill={lightsOn ? '#304055' : '#607888'}
        />
        <rect x="614" y="125" width="4" height="18" fill={lightsOn ? '#304055' : '#607888'} />

        {/* Night lights on Pudong towers */}
        {lightsOn &&
          [
            [524, 185], [524, 235], [572, 200], [578, 165], [620, 210],
            [666, 215], [706, 218], [746, 210], [770, 225],
          ].map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="2.2"
              fill="#FFD080"
              opacity="0.9"
              animate={{ opacity: [0.9, 0.45, 0.9] }}
              transition={{ repeat: Infinity, duration: 1.4 + i * 0.22 }}
            />
          ))}
      </g>

      {/* ===== HUANGPU RIVER ===== */}
      <rect x="0" y="308" width="800" height="192" fill="url(#waitanRiver)" />

      {/* River ripple waves */}
      {[0, 1, 2, 3, 4].map(i => (
        <motion.path
          key={i}
          d={`M ${-80 + i * 200} ${336 + i * 8} Q ${i * 200 + 60} ${328 + i * 8} ${i * 200 + 180} ${336 + i * 8} Q ${i * 200 + 260} ${344 + i * 8} ${i * 200 + 380} ${336 + i * 8}`}
          fill="none"
          stroke={lightsOn ? 'rgba(180,140,40,0.28)' : 'rgba(255,255,255,0.22)'}
          strokeWidth="2"
          animate={{ x: [0, 32, 0] }}
          transition={{ repeat: Infinity, duration: 3.2 + i * 0.7, ease: 'easeInOut' }}
        />
      ))}

      {/* Night river light reflections */}
      {lightsOn &&
        [
          { x: 30, w: 45, col: '#FFE880' },
          { x: 130, w: 32, col: '#FFA840' },
          { x: 220, w: 55, col: '#FFE880' },
          { x: 340, w: 38, col: '#FF9060' },
          { x: 430, w: 50, col: '#FFD060' },
          { x: 530, w: 28, col: '#FF88AA' },
        ].map((r, i) => (
          <motion.rect
            key={i}
            x={r.x}
            y={312}
            width={r.w}
            height={85}
            fill={r.col}
            opacity="0.11"
            animate={{ opacity: [0.11, 0.055, 0.11] }}
            transition={{ repeat: Infinity, duration: 2.2 + i * 0.45 }}
          />
        ))}

      {/* ===== BUND BUILDINGS (left side) — clickable for Task 1 ===== */}
      <g
        onClick={handleBuildingClick}
        style={{ cursor: currentTaskIndex === 1 ? 'pointer' : 'default' }}
      >
        {/* === Building 1: Custom House — clock tower (leftmost) === */}
        <rect x="10" y="90" width="100" height="225" fill="url(#facadeA)" />
        {/* Rusticated base */}
        <rect x="10" y="255" width="100" height="60" fill={lightsOn ? '#A89050' : '#C4AE78'} />
        {/* Horizontal string courses */}
        <rect x="10" y="175" width="100" height="6" fill={corniceFill} opacity="0.7" />
        <rect x="10" y="225" width="100" height="5" fill={corniceFill} opacity="0.6" />
        {/* Ionic columns — pairs */}
        {[20, 40, 60, 80, 93].map(x => (
          <g key={x}>
            <rect x={x} y="140" width="7" height="120" fill="rgba(0,0,0,0.1)" rx="2" />
            {/* Capital */}
            <ellipse cx={x + 3.5} cy="140" rx="5" ry="2.5" fill={corniceFill} opacity="0.5" />
          </g>
        ))}
        {/* Clock tower */}
        <rect x="35" y="52" width="42" height="42" fill={lightsOn ? '#C8B068' : '#E0C888'} />
        <rect x="30" y="44" width="52" height="10" fill={corniceFill} />
        {/* Clock face */}
        <circle cx="56" cy="72" r="16" fill={lightsOn ? '#F4EE98' : '#FFFCE8'} stroke="#AA8830" strokeWidth="2.5" />
        <circle cx="56" cy="72" r="13" fill="none" stroke="#CC9940" strokeWidth="1" />
        {/* Clock hands */}
        <line x1="56" y1="72" x2="56" y2="61" stroke="#664400" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="56" y1="72" x2="64" y2="75" stroke="#664400" strokeWidth="2" strokeLinecap="round" />
        <circle cx="56" cy="72" r="2" fill="#664400" />
        {/* Hour marks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => {
          const rad = (a * Math.PI) / 180
          return (
            <line
              key={a}
              x1={56 + Math.cos(rad) * 10}
              y1={72 + Math.sin(rad) * 10}
              x2={56 + Math.cos(rad) * 12.5}
              y2={72 + Math.sin(rad) * 12.5}
              stroke="#664400"
              strokeWidth="1.2"
            />
          )
        })}
        {/* Spire */}
        <rect x="50" y="30" width="12" height="16" fill={lightsOn ? '#B09848' : '#D0B860'} />
        <polygon points="56,18 50,30 62,30" fill={lightsOn ? '#C0A848' : '#D8C060'} />
        {/* Top cornice */}
        <rect x="8" y="86" width="104" height="8" fill={corniceFill} />
        {/* Windows — arched */}
        {[
          [18, 148], [50, 148], [82, 148],
          [18, 185], [50, 185], [82, 185],
          [18, 222], [50, 222], [82, 222],
          [18, 260], [50, 260], [82, 260],
        ].map(([wx, wy], i) => (
          <g key={i}>
            <rect x={wx} y={wy} width="22" height="28" fill={windowFill} rx="1" opacity={windowOpacity} />
            <path
              d={`M ${wx} ${wy} Q ${wx + 11} ${wy - 9} ${wx + 22} ${wy}`}
              fill={lightsOn ? '#FFEC90' : '#C8D8E8'}
            />
            {lightsOn && (
              <rect x={wx} y={wy} width="22" height="28" fill="#FFD060" opacity="0.15" rx="1" />
            )}
          </g>
        ))}

        {/* === Building 2: Broad neoclassical (HSBC style) === */}
        <rect x="115" y="108" width="118" height="207" fill="url(#facadeB)" />
        {/* Rusticated base */}
        <rect x="115" y="248" width="118" height="67" fill={lightsOn ? '#B0A060' : '#CCBA80'} />
        {/* Cornice / entablature */}
        <rect x="112" y="100" width="124" height="12" fill={lightsOn ? '#B09050' : '#CEB870'} />
        {/* Columns — grand portico feel */}
        {[122, 142, 162, 182, 202, 220].map(x => (
          <rect key={x} x={x} y="120" width="9" height="125" fill="rgba(0,0,0,0.09)" rx="3" />
        ))}
        {/* Dome */}
        <ellipse cx="174" cy="106" rx="34" ry="16" fill={lightsOn ? '#988840' : '#B8A860'} />
        <ellipse cx="174" cy="93" rx="20" ry="16" fill={lightsOn ? '#A89448" : '#C8B86A'} />
        <ellipse cx="174" cy="82" rx="10" ry="12" fill={lightsOn ? '#B09A48" : '#D0C060'} />
        <circle cx="174" cy="72" r="4" fill={lightsOn ? '#C8A830' : '#E0C040'} />
        {/* Arched windows */}
        {[
          [122, 130], [156, 130], [190, 130], [214, 130],
          [122, 168], [156, 168], [190, 168], [214, 168],
          [122, 206], [156, 206], [190, 206], [214, 206],
          [130, 254], [162, 254], [194, 254],
        ].map(([wx, wy], i) => (
          <g key={i}>
            <rect x={wx} y={wy} width="24" height="30" fill={windowFillB} rx="1" opacity={windowOpacity} />
            <path
              d={`M ${wx} ${wy} Q ${wx + 12} ${wy - 10} ${wx + 24} ${wy}`}
              fill={lightsOn ? '#FFDC80' : '#AABCCC'}
            />
          </g>
        ))}

        {/* === Building 3: Tall slim Art Deco === */}
        <rect x="238" y="75" width="72" height="240" fill="url(#facadeA)" />
        {/* Stepped top */}
        <rect x="244" y="56" width="60" height="22" fill={lightsOn ? '#A88840' : '#C8A858'} />
        <rect x="252" y="40" width="44" height="20" fill={lightsOn ? '#B09048' : '#D0B060'} />
        <rect x="260" y="26" width="28" height="16" fill={lightsOn ? '#B89848' : '#D8B860'} />
        <polygon points="274,14 260,26 288,26" fill={lightsOn ? '#C0A040' : '#E0C050'} />
        {/* Cornice */}
        <rect x="236" y="68" width="76" height="9" fill={corniceFill} />
        {/* Pilasters */}
        {[244, 262, 280, 298].map(x => (
          <rect key={x} x={x} y="77" width="6" height="236" fill="rgba(0,0,0,0.08)" />
        ))}
        {/* Windows */}
        {[
          [244, 92], [272, 92], [244, 124], [272, 124],
          [244, 156], [272, 156], [244, 188], [272, 188],
          [244, 220], [272, 220], [244, 252], [272, 252],
          [244, 284], [272, 284],
        ].map(([wx, wy], i) => (
          <rect
            key={i}
            x={wx}
            y={wy}
            width="24"
            height="26"
            fill={windowFill}
            rx="1"
            opacity={windowOpacity}
          />
        ))}

        {/* === Building 4: Peace Hotel style === */}
        <rect x="315" y="96" width="90" height="219" fill="url(#facadeB)" />
        {/* Green copper pyramid roof */}
        <polygon
          points="315,96 405,96 388,70 332,70"
          fill={lightsOn ? '#2A5838' : '#3A7848'}
        />
        {/* Dormers on pyramid */}
        {[335, 360, 380].map(x => (
          <g key={x}>
            <polygon
              points={`${x},88 ${x + 8},75 ${x + 16},88`}
              fill={lightsOn ? '#234830' : '#307040'}
            />
            <rect x={x + 2} y="82" width="12" height="8" fill={windowFill} opacity="0.8" />
          </g>
        ))}
        {/* Flagpole */}
        <line x1="360" y1="45" x2="360" y2="72" stroke={lightsOn ? '#888' : '#AAA'} strokeWidth="2" />
        <rect x="360" y="45" width="16" height="10" fill="#DD2200" opacity="0.9" />
        {/* Cornice */}
        <rect x="313" y="90" width="94" height="9" fill={corniceFillB} />
        {/* Columns */}
        {[322, 338, 356, 374, 392].map(x => (
          <rect key={x} x={x} y="105" width="8" height="208" fill="rgba(0,0,0,0.09)" rx="2" />
        ))}
        {/* Windows */}
        {[
          [322, 118], [350, 118], [378, 118],
          [322, 150], [350, 150], [378, 150],
          [322, 182], [350, 182], [378, 182],
          [322, 214], [350, 214], [378, 214],
          [322, 246], [350, 246], [378, 246],
          [322, 278], [350, 278], [378, 278],
        ].map(([wx, wy], i) => (
          <rect
            key={i}
            x={wx}
            y={wy}
            width="22"
            height="26"
            fill={windowFillB}
            rx="1"
            opacity={windowOpacity}
          />
        ))}

        {/* === Building 5: Heavy bank with colonnade === */}
        <rect x="410" y="118" width="84" height="197" fill="url(#facadeA)" />
        {/* Rusticated base */}
        <rect x="410" y="258" width="84" height="57" fill={lightsOn ? '#A08840' : '#C0A858'} />
        {/* Cornice */}
        <rect x="408" y="110" width="88" height="10" fill={corniceFill} />
        {/* Triangular pediment */}
        <polygon
          points="408,110 496,110 452,84"
          fill={lightsOn ? '#988038' : '#B89858'}
        />
        {/* Thick columns */}
        {[418, 436, 454, 472, 488].map(x => (
          <g key={x}>
            <rect x={x} y="120" width="10" height="195" fill="rgba(0,0,0,0.12)" rx="3" />
            <ellipse cx={x + 5} cy="120" rx="6" ry="3" fill={corniceFill} opacity="0.5" />
          </g>
        ))}
        {/* Windows */}
        {[
          [416, 135], [444, 135], [472, 135],
          [416, 168], [444, 168], [472, 168],
          [416, 201], [444, 201], [472, 201],
          [416, 234], [444, 234], [472, 234],
          [416, 267], [444, 267], [472, 267],
        ].map(([wx, wy], i) => (
          <rect
            key={i}
            x={wx}
            y={wy}
            width="22"
            height="26"
            fill={windowFill}
            rx="1"
            opacity={windowOpacity}
          />
        ))}

        {/* Task 1 click hint */}
        {currentTaskIndex === 1 && !lightsOn && (
          <motion.g animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}>
            <rect x="120" y="60" width="220" height="32" fill="rgba(255,255,255,0.88)" rx="16" />
            <text
              x="230"
              y="81"
              textAnchor="middle"
              fontSize="14"
              fill="#0D47A1"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              点击大楼开灯！
            </text>
          </motion.g>
        )}
        {lightsOn && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <rect x="100" y="60" width="270" height="32" fill="rgba(0,0,0,0.65)" rx="16" />
            <text
              x="235"
              y="81"
              textAnchor="middle"
              fontSize="14"
              fill="#FFD700"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              外滩亮灯啦！
            </text>
          </motion.g>
        )}
      </g>

      {/* Building glow halos at night */}
      {lightsOn && (
        <g opacity="0.35">
          <ellipse cx="56" cy="90" rx="60" ry="20" fill="#FFD080" />
          <ellipse cx="174" cy="100" rx="70" ry="18" fill="#FFE090" />
          <ellipse cx="274" cy="68" rx="50" ry="16" fill="#FFD080" />
          <ellipse cx="360" cy="68" rx="60" ry="15" fill="#FFCC60" />
          <ellipse cx="452" cy="110" rx="55" ry="16" fill="#FFD080" />
        </g>
      )}

      {/* ===== PROMENADE / RIVERSIDE WALKWAY ===== */}
      {/* Stone walkway surface */}
      <rect x="0" y="292" width="510" height="22" fill="url(#promenadeGrad)" />
      {/* Walkway paving seams */}
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1={i * 44}
          y1="292"
          x2={i * 44}
          y2="314"
          stroke={lightsOn ? '#504840' : '#707060'}
          strokeWidth="1"
          opacity="0.4"
        />
      ))}
      <rect x="0" y="290" width="510" height="4" fill={lightsOn ? '#888070' : '#A8A090'} />

      {/* Classical balustrade railing */}
      {/* Top rail */}
      <rect x="6" y="270" width="490" height="6" fill={lightsOn ? '#B0A068' : '#CCC088'} rx="2" />
      {/* Bottom rail */}
      <rect x="6" y="288" width="490" height="4" fill={lightsOn ? '#A09058' : '#BCBA78'} rx="1" />
      {/* Baluster posts */}
      {Array.from({ length: 22 }).map((_, i) => (
        <g key={i}>
          {/* Post shaft */}
          <rect
            x={8 + i * 22}
            y="274"
            width="5"
            height="14"
            fill={lightsOn ? '#C0B070' : '#D8CC88'} rx="1"
          />
          {/* Post capital bulge */}
          <ellipse cx={10.5 + i * 22} cy="274" rx="4" ry="2.5" fill={lightsOn ? '#D0C078' : '#E8D898'} />
        </g>
      ))}

      {/* Lamp posts */}
      {[68, 188, 318, 438].map(x => (
        <g key={x}>
          {/* Pole */}
          <rect x={x} y="226" width="5" height="66" fill={lightsOn ? '#484038' : '#686058'} />
          {/* Arm bracket */}
          <path
            d={`M ${x + 2} 238 Q ${x + 16} 228 ${x + 22} 228`}
            fill="none"
            stroke={lightsOn ? '#484038' : '#686058'}
            strokeWidth="3"
          />
          {/* Lamp head */}
          <ellipse cx={x + 22} cy="224" rx="10" ry="4" fill={lightsOn ? '#888' : '#999'} />
          <path
            d={`M ${x + 14},224 Q ${x + 22},232 ${x + 30},224`}
            fill={lightsOn ? '#606060' : '#808080'}
          />
          {/* Light glow at night */}
          {lightsOn && (
            <>
              <ellipse cx={x + 22} cy="222" rx="8" ry="10" fill="url(#lampGlow)" opacity="0.85" />
              <ellipse cx={x + 22} cy="220" rx="4" ry="5" fill="#FFE890" opacity="0.9" />
            </>
          )}
          {/* Pole base */}
          <rect x={x - 2} y="288" width="9" height="6" fill={lightsOn ? '#383028' : '#585048'} rx="1" />
        </g>
      ))}

      {/* ===== SHIP — Task 0 ===== */}
      <motion.g
        onClick={handleShipClick}
        style={{ cursor: currentTaskIndex === 0 ? 'pointer' : 'default' }}
        whileHover={currentTaskIndex === 0 ? { scale: 1.04 } : {}}
        animate={
          shipHonked
            ? { x: [0, 15, 50, 110, 180] }
            : { y: [0, 3, 0, -2, 0] }
        }
        transition={
          shipHonked
            ? { duration: 3.5, ease: 'easeIn' }
            : { repeat: Infinity, duration: 4, ease: 'easeInOut' }
        }
      >
        {/* Hull — shaped trapezoid with bow */}
        <path
          d="M 505,346 L 512,378 L 748,378 L 758,346 Q 740,336 505,336 Z"
          fill="url(#hullGrad)"
        />
        {/* Waterline stripe */}
        <path
          d="M 508,352 L 745,352 L 755,346 L 505,346 Z"
          fill="#E03030"
          opacity="0.5"
        />
        {/* White band */}
        <path
          d="M 510,336 L 748,336 L 758,346 L 505,346 Z"
          fill="#F0F0E8"
        />

        {/* Main deck */}
        <rect x="522" y="304" width="210" height="36" fill="url(#deckGrad)" />
        {/* Deck planks */}
        {[528, 548, 568, 588, 608, 628, 648, 668, 688, 708, 724].map(x => (
          <line key={x} x1={x} y1="304" x2={x} y2="340" stroke="#C8C0A8" strokeWidth="1" opacity="0.4" />
        ))}

        {/* Superstructure */}
        <rect x="552" y="268" width="140" height="38" fill="#EEEAE0" />
        <rect x="574" y="242" width="98" height="28" fill="#E8E4D8" />
        <rect x="590" y="220" width="68" height="24" fill="#E2DED2" />
        {/* Bridge roof */}
        <rect x="584" y="215" width="80" height="8" fill="#D8D4C8" />

        {/* Bridge windows */}
        {[594, 612, 630, 648].map(x => (
          <g key={x}>
            <rect x={x} y="223" width="14" height="16" fill={lightsOn ? '#FFD880' : '#90B8D0'} rx="1" />
            <line x1={x + 7} y1="223" x2={x + 7} y2="239" stroke={lightsOn ? '#FFB040' : '#6898B0'} strokeWidth="0.8" />
          </g>
        ))}

        {/* Upper deck windows */}
        {[558, 580, 602, 624, 646, 668, 686].map(x => (
          <rect key={x} x={x} y="272" width="12" height="14" fill={lightsOn ? '#FFD070' : '#A0BDD0'} rx="1" opacity="0.85" />
        ))}

        {/* Funnel */}
        <path d="M 606,218 L 600,270 L 630,270 L 624,218 Z" fill="#CC2200" />
        <rect x="596" y="213" width="36" height="8" fill="#991800" rx="2" />
        {/* Funnel stripe */}
        <path d="M 602,240 L 598,270 L 602,270 L 606,240 Z" fill="#AA1A00" opacity="0.5" />

        {/* Smoke puff on honk */}
        {shipHonked && (
          <motion.g
            initial={{ opacity: 0.8, y: 0, scaleX: 1 }}
            animate={{ opacity: 0, y: -50, scaleX: 1.6 }}
            transition={{ duration: 2, repeat: 2 }}
          >
            <ellipse cx="615" cy="205" rx="14" ry="10" fill="#909090" opacity="0.65" />
            <ellipse cx="626" cy="188" rx="10" ry="8" fill="#A0A0A0" opacity="0.5" />
            <ellipse cx="612" cy="174" rx="8" ry="6" fill="#B0B0B0" opacity="0.38" />
          </motion.g>
        )}

        {/* Mast */}
        <line x1="660" y1="340" x2="660" y2="196" stroke={lightsOn ? '#666' : '#888'} strokeWidth="2.5" />
        {/* Signal flags */}
        <rect x="660" y="200" width="16" height="9" fill="#DD2200" opacity="0.85" />
        <rect x="660" y="210" width="16" height="9" fill="#F0E000" opacity="0.85" />

        {/* Portholes on hull */}
        {[528, 556, 584, 612, 640, 668, 696, 724].map(x => (
          <g key={x}>
            <circle cx={x} cy="360" r="6" fill={lightsOn ? '#FFE080' : '#C0D0E0'} stroke="#888" strokeWidth="1.5" />
            <circle cx={x} cy="360" r="3" fill={lightsOn ? '#FFB840' : '#A0B8CC'} />
          </g>
        ))}

        {/* Deck railing */}
        {[526, 546, 566, 586, 606, 626, 646, 666, 686, 706, 726].map(x => (
          <line key={x} x1={x} y1="304" x2={x} y2="314" stroke="#AAA" strokeWidth="1.5" />
        ))}
        <line x1="526" y1="304" x2="726" y2="304" stroke="#AAA" strokeWidth="2" />
        <line x1="526" y1="309" x2="726" y2="309" stroke="#AAA" strokeWidth="1" opacity="0.5" />

        {/* Anchor chain */}
        <path d="M 515,350 Q 510,370 512,378" fill="none" stroke="#888" strokeWidth="2" strokeDasharray="3,3" />

        {/* Honk effect */}
        {shipHonked && (
          <motion.g
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: [0, 1, 1, 0], x: [0, 8, 20, 40] }}
            transition={{ duration: 1.4 }}
          >
            <text
              x="622"
              y="194"
              textAnchor="middle"
              fontSize="15"
              fill={lightsOn ? '#FFE080' : '#333'}
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              呜——！
            </text>
          </motion.g>
        )}

        {/* Tap hint */}
        {currentTaskIndex === 0 && !shipHonked && (
          <motion.text
            x="632"
            y="402"
            textAnchor="middle"
            fontSize="13"
            fill="#B22222"
            fontWeight="bold"
            fontFamily="sans-serif"
            animate={{ opacity: [1, 0.35, 1] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
          >
            点击鸣笛！
          </motion.text>
        )}
      </motion.g>
    </svg>
  )
}
