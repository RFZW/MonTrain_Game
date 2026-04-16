import { useEffect, useRef, useState } from "react"

import slimeIdle1 from "./assets/slime/slime-idle-1.png"
import slimeIdle2 from "./assets/slime/slime-idle-2.png"
import slimeIdle3 from "./assets/slime/slime-idle-3.png"
import slimeMove1 from "./assets/slime/slime-move-1.png"
import slimeMove2 from "./assets/slime/slime-move-2.png"

import slime2Idle1 from "./assets/slime2/slime2-idle-1.png"
import slime2Idle2 from "./assets/slime2/slime2-idle-2.png"
import slime2Idle3 from "./assets/slime2/slime2-idle-3.png"
import slime2Move1 from "./assets/slime2/slime2-move-1.png"
import slime2Move2 from "./assets/slime2/slime2-move-2.png"

import slime3Idle1 from "./assets/slime3/slime3-idle-1.png"
import slime3Idle2 from "./assets/slime3/slime3-idle-2.png"
import slime3Idle3 from "./assets/slime3/slime3-idle-3.png"
import slime3Move1 from "./assets/slime3/slime3-move-1.png"
import slime3Move2 from "./assets/slime3/slime3-move-2 (2).png"

import slime4Idle1 from "./assets/slime4/slime4-idle-1.png"
import slime4Idle2 from "./assets/slime4/slime4-idle-2.png"
import slime4Idle3 from "./assets/slime4/slime4-idle-3.png"
import slime4Move1 from "./assets/slime4/slime4-move-1.png"
import slime4Move2 from "./assets/slime4/slime4-move-2.png"

import plant1Idle1 from "./assets/plant1/plant1-idle-1.png"
import plant1Idle2 from "./assets/plant1/plant1-idle-2.png"
import plant1Idle3 from "./assets/plant1/plant1-idle-3.png"
import plant1Move1 from "./assets/plant1/plant1-move-1.png"
import plant1Move2 from "./assets/plant1/plant1-move-2.png"

import plant2Idle1 from "./assets/plant2/plant2-idle-1.png"
import plant2Idle2 from "./assets/plant2/plant2-idle-2.png"
import plant2Idle3 from "./assets/plant2/plant2-idle-3.png"
import plant2Move1 from "./assets/plant2/plant2-move-1.png"
import plant2Move2 from "./assets/plant2/plant2-move-2.png"

import plant3Idle1 from "./assets/plant3/plant3-idle-1.png"
import plant3Idle2 from "./assets/plant3/plant3-idle-2.png"
import plant3Idle3 from "./assets/plant3/plant3-idle-3.png"
import plant3Move1 from "./assets/plant3/plant3-move-1.png"
import plant3Move2 from "./assets/plant3/plant3-move-2.png"

import fire1Idle1 from "./assets/fire1/fire1-idle-1.png"
import fire1Idle2 from "./assets/fire1/fire1-idle-2.png"
import fire1Idle3 from "./assets/fire1/fire1-idle-3.png"
import fire1Move1 from "./assets/fire1/fire1-move-1.png"
import fire1Move2 from "./assets/fire1/fire1-move-2.png"

import fire2Idle1 from "./assets/fire2/fire2-idle-1.png"
import fire2Idle2 from "./assets/fire2/fire2-idle-2.png"
import fire2Idle3 from "./assets/fire2/fire2-idle-3.png"
import fire2Move1 from "./assets/fire2/fire2-move-1.png"
import fire2Move2 from "./assets/fire2/fire2-move-2.png"

import frog1Idle1 from "./assets/frog1/frog1-idle-1.png"
import frog1Idle2 from "./assets/frog1/frog1-idle-2.png"
import frog1Idle3 from "./assets/frog1/frog1-idle-3.png"
import frog1Move1 from "./assets/frog1/frog1-move-1.png"
import frog1Move2 from "./assets/frog1/frog1-move-2.png"

import bg_park from "./assets/bg/bg-park.png"
import bg_volcano from "./assets/bg/bg-volcano1.png"
import bg_ruins from "./assets/bg/bg-ruins.png"
import bg_factory from "./assets/bg/bg-factory.png"
import bg_shipwreck from "./assets/bg/bg-shipwreck-2.png"

const SLIME_SIZE = 256 // w-64
const SPEED = 12 // increased from 4 → moves faster
const DECISION_INTERVAL = 2000
const MOVE_DURATION = 1000
const FRAME_DURATION = 200

const MONSTERS = {
  slime: {
    idle: [slimeIdle1, slimeIdle2, slimeIdle3],
    move: [slimeMove1, slimeMove2]
  },
  slime2: {
    idle: [slime2Idle1, slime2Idle2, slime2Idle3],
    move: [slime2Move1, slime2Move2]
  },
  slime3: {
    idle: [slime3Idle1, slime3Idle2, slime3Idle3],
    move: [slime3Move1, slime3Move2]
  },
  slime4: {
    idle: [slime4Idle1, slime4Idle2, slime4Idle3],
    move: [slime4Move1, slime4Move2]
  },
  plant1: {
    idle: [plant1Idle1, plant1Idle2, plant1Idle3],
    move: [plant1Move1, plant1Move2]
  },
  plant2: {
    idle: [plant2Idle1, plant2Idle2, plant2Idle3],
    move: [plant2Move1, plant2Move2]
  },
  plant3: {
    idle: [plant3Idle1, plant3Idle2, plant3Idle3],
    move: [plant3Move1, plant3Move2]
  },
  fire1: {
    idle: [fire1Idle1, fire1Idle2, fire1Idle3],
    move: [fire1Move1, fire1Move2]
  },
  fire2: {
    idle: [fire2Idle1, fire2Idle2, fire2Idle3],
    move: [fire2Move1, fire2Move2]
  },
  frog1: {
    idle: [frog1Idle1, frog1Idle2, frog1Idle3],
    move: [frog1Move1, frog1Move2]
  }
}

const LOCATION_EFFECTS = {
  "🌳 Park": {
    wood: +2,
    water: +1,
    metal: -1
  },
  "🌋 Volcano": {
    fire: +2,
    earth: +1,
    water: -1
  },
  "🏛️ Ruins": {
    earth: +2,
    wood: +1,
    fire: -1
  },
  "🏭 Factory": {
    metal: +2,
    fire: +1,
    wood: -1
  },
  "🚢 Shipwreck": {
    water: +2,
    metal: +1,
    earth: -1
  }
}

const EVOLUTIONS = [
  {
    from: "slime",
    levelReq: 1,
    expReq: 10,
    check: stats => stats.wood >= 12 && stats.wood > stats.water,
    to: "plant1",
    resetExp: true,
    newLevel: 2
  },
  {
    from: "slime",
    levelReq: 1,
    expReq: 10,
    check: stats => true, // fallback if wood condition not met
    to: "slime2",
    resetExp: true,
    newLevel: 2
  },
  {
    from: "slime2",
    levelReq: 2,
    expReq: 10,
    check: stats => stats.wood >= 12 && stats.wood > stats.water,
    to: "plant2",
    resetExp: true,
    newLevel: 3
  },
  {
    from: "slime2",
    levelReq: 2,
    expReq: 10,
    check: stats => true, // fallback if wood condition not met
    to: "slime3",
    resetExp: true,
    newLevel: 3
  },
  {
    from: "slime3",
    levelReq: 3,
    expReq: 10,
    check: stats => stats.wood >= 12 && stats.wood > stats.water,
    to: "plant3",
    resetExp: true,
    newLevel: 4
  },
  {
    from: "slime3",
    levelReq: 3,
    expReq: 10,
    check: stats => true, // fallback if wood condition not met
    to: "slime4",
    resetExp: true,
    newLevel: 4
  },
  {
    from: "plant1",
    levelReq: 2,
    expReq: 10,
    check: stats => stats.fire >= 15 && stats.fire > stats.wood,
    to: "fire1",
    resetExp: true,
    newLevel: 3
  },
  {
    from: "plant1",
    levelReq: 2,
    expReq: 10,
    check: stats => true,
    to: "plant2",
    resetExp: true,
    newLevel: 3
  },
  {
    from: "plant2",
    levelReq: 3,
    expReq: 10,
    check: stats => stats.fire >= 15 && stats.fire > stats.wood,
    to: "fire2",
    resetExp: true,
    newLevel: 4
  },
  {
    from: "plant2",
    levelReq: 3,
    expReq: 10,
    check: stats => true,
    to: "plant3",
    resetExp: true,
    newLevel: 4
  },
  {
    from: "fire1",
    levelReq: 3,
    expReq: 10,
    check: stats => stats.earth >= 20 && stats.metal >= 20,
    to: "frog1",
    resetExp: true,
    newLevel: 4
  },
  {
    from: "fire1",
    levelReq: 3,
    expReq: 10,
    check: stats => true, // fallback if wood condition not met
    to: "fire2",
    resetExp: true,
    newLevel: 4
  }
]

const CREATURE_BLURBS = {
  slime: "The subject has been observed to have an abundance of energy, constantly dragging itself across the floor. Its innate curiosity could be attributed to its naivety, often prodding at objects it shouldn't. Thankfully, its gel-like body makes it impervious to most forms of Harm. \n\nHint for Special Evo: Wood",
  slime2: "The subject have started to supported itself, trying to maintain an upright posture despite its uneven weight distribution. It seems to be an attempt to be taller in order to further its reach. However, they don't seem too stable, often wobbling either from the momentum or breeze. \n\nHint for Special Evo: Wood",
  slime3: "The subject has doubled in size, which unfortunately meant it was no longer able to support itself. With its stubby appendages, it has thus develop a lethargic nature, often staying in one spot instead. It has been found to be unresponsive to stimuli, preferring to take a nap instead. \n\nHint for Special Evo: Wood",
  slime4: "It seems to have found a way to overcome its short appendages: Excessive Growth. It seems to be able to generate greater mass through absorption of organic matter. Once it generated enough, there is a high chance of the growth to develop consciousness, though albeit not a hive mind. The newly formed growth does seem to be in pain, but the main body seems to be unaffected by the changes, continuing to cycle of consumption and growth. \n\nFinal Stage.",
  plant1: "A parasitic plants seems to have found it way onto the subject, draining it off its energy to fuel its growth. The host body gets smaller as time passes, soon making it incapable of movement. To compensate for the loss of mobility, the parasite grew vines, which is capable of hobbling around. If something is not done soon, the host body would soon cease to be. \n\nHint for Special Evo: Fire",
  plant2: "Through thorough consumption of the vitality of the host, the parasitic body overtakes as the main host, wrapping its vines together in a cocoon. The remains of the original body is fossilized into a platform for the vines to grow into. The measly vines have thicken and broaden into sturdy and flexible trunks, giving the subject great mobility. A pair of red light emits from the cocoon, giving theory that it undergoing a metamorphosis.\n\nHint for Special Evo: Fire",
  plant3: "After sometime, a humanoid figure seem to have emerged from the cocoon. The mask on its faces seems to be a decoy as its vitals remain in its chest where the red eyes are; any damages to the body seems to be superficial as it is easily able to propagate any amount of vines to make up for the loss. Despite it developing a humanoid form, it is unlikable to mask for humans, though researchers have reported that it has been seen observing our behaviours, mimicking them at times. \n\nFinal Stage.",
  fire1: "Attempts at setting the parasite on fire was successful, albeit at a cost. The subject now displayed a constant state of lethargy, which could be attributed to the remains of the parasite, which has solidify into a iron crown. Being significantly heavier than the subject, the pressure that the subject is under has drained it of most of its energy. The crown itself is a mystery as it seems to be able to slightly warped itself based on the subject desire. \n\nHint for Special Evo: Earth, Metal.",
  fire2: "Long exposure to the crown has cause the crown to warp in on the host, trapping them in a steel shroud. Researchers are unable to find the original subject's body due to the overwhelming heats exuding from the core. From the heat, the subject has been able to levitate, being able to freely move in the air. Little can be observed from their behaviour as they are often seen floating in a single spot. It has been brough to our concern that the subject is capable of generating more heat if need, potentially overheating many crucial system. \n\nFinal Stage.",
  frog1: "After the incorporation of steel and metal, the crown was forcibly warped into a frog-like mask by the subject. The reason for the shape is unknown though the subject has taken a liking to the shape. It developed the ability to levitate and has hidden itself behind the mask and shroud. Little can be observed from the behaviour, though it does see to enjoy its new form. Future research is needed to understand the subject. \n\nFinal Stage."
}

const initialPlayer = {
  monType: "slime",
  nickname: "Test Subject",
  stats: {
    fire: 1,
    water: 1,
    earth: 1,
    wood: 1,
    metal: 1
  },
  EXP: 0,
  level: 1
}

export default function App() {
  const frameRef = useRef(null)

  const [x, setX] = useState(0)
  const [direction, setDirection] = useState(0) // -1 left, 0 idle, 1 right
  const [moving, setMoving] = useState(false)

  const [player, setPlayer] = useState(initialPlayer)
  const sprites = MONSTERS[player.monType]
  const [sprite, setSprite] = useState(sprites.idle[0])

  const [idleAlt, setIdleAlt] = useState(false)
  const xRef = useRef(0)
  const idleIntervalRef = useRef(null)

  const [selectedAction, setSelectedAction] = useState(null) // which button is disabled
  const [isFading, setIsFading] = useState(false) // black screen on/off
  const [background, setBackground] = useState(bg_park) // default background
  const [editingName, setEditingName] = useState(false)

  const StatRow = ({ label, value }) => (
    <div className="flex justify-between">
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  )

  const getLevelExpRange = level => {
    return { min: 0, max: 10 } // always 0–10 regardless of level
  }

  const getExpPercent = (exp, level) => {
    const { min, max } = getLevelExpRange(level)
    return Math.min(100, ((exp - min) / (max - min)) * 100)
  }

  /* === CENTER SLIME INITIALLY === */
  useEffect(() => {
    if (frameRef.current) {
      const frameWidth = frameRef.current.clientWidth
      setX((frameWidth - SLIME_SIZE) / 2) // center
    }
  }, [])

  /* === DECISION LOOP (every 2s) === */
  useEffect(() => {
    const decide = () => {
      stopIdle()
      if (!frameRef.current) return

      const frameWidth = frameRef.current.clientWidth
      const maxX = frameWidth - SLIME_SIZE
      const currentX = xRef.current

      let options = [-1, 0, 1]

      // Edge restriction
      if (currentX <= 0) options = [0, 1]
      if (currentX >= maxX) options = [-1, 0]

      const choice = options[Math.floor(Math.random() * options.length)]

      if (choice === 0) {
        startIdle()
      } else {
        startMove(choice)
      }
    }

    const interval = setInterval(decide, DECISION_INTERVAL)
    return () => clearInterval(interval)
  }, [player])

  const startMove = dir => {
    const currentSprites = MONSTERS[player.monType] // <-- always fresh
    setDirection(dir)
    setMoving(true)
    setSprite(currentSprites.move[0])

    let frame = 0
    const moveTick = setInterval(() => {
      frame++
      setSprite(currentSprites.move[frame % currentSprites.move.length])

      setX(prev => {
        if (!frameRef.current) return prev
        const frameWidth = frameRef.current.clientWidth
        const maxX = frameWidth - SLIME_SIZE
        const next = prev + dir * SPEED
        return Math.max(0, Math.min(maxX, next))
      })
    }, FRAME_DURATION)

    setTimeout(() => {
      clearInterval(moveTick)
      setMoving(false)
      setDirection(0)
      setSprite(currentSprites.idle[0]) // back to idle of new monster
    }, MOVE_DURATION)
  }

  const startIdle = () => {
    setDirection(0)
    setMoving(false)

    // Clear any previous idle loop
    if (idleIntervalRef.current) {
      clearInterval(idleIntervalRef.current)
    }

    // Always start from idle1 - use current monster type
    const currentSprites = MONSTERS[player.monType]
    setSprite(currentSprites.idle[0])

    idleIntervalRef.current = setInterval(() => {
      const alt = Math.random() < 0.5 ? 1 : 2

      setSprite(currentSprites.idle[alt])

      setTimeout(() => {
        setSprite(currentSprites.idle[0])
      }, FRAME_DURATION)
    }, FRAME_DURATION * 2)
  }

  const stopIdle = () => {
    if (idleIntervalRef.current) {
      clearInterval(idleIntervalRef.current)
      idleIntervalRef.current = null
    }
  }

  const tryEvolution = player => {
    for (const evo of EVOLUTIONS) {
      if (player.monType === evo.from && player.level >= evo.levelReq && player.EXP >= evo.expReq && evo.check(player.stats)) {
        return {
          ...player,
          monType: evo.to,
          level: evo.newLevel ?? player.level,
          EXP: evo.resetExp ? 0 : player.EXP
        }
      }
    }
    return player
  }

  const handleActionClick = actionId => {
    if (actionId === selectedAction) return

    setIsFading(true)

    setTimeout(() => {
      setSelectedAction(actionId)

      setPlayer(prev => {
        const effects = LOCATION_EFFECTS[actionId]
        if (!effects) return prev

        const newStats = { ...prev.stats }
        Object.entries(effects).forEach(([key, delta]) => {
          newStats[key] = Math.max(0, newStats[key] + delta)
        })

        let updated = {
          ...prev,
          EXP: prev.EXP + 1,
          stats: newStats
        }

        // Check for evolution when EXP reaches 10
        if (updated.EXP >= 10) {
          updated = tryEvolution(updated)
        }

        return updated
      })

      // Change background based on location
      if (actionId === "🌳 Park") {
        setBackground(bg_park)
      }
      // you can add more backgrounds later:
      if (actionId === "🌋 Volcano") {
        setBackground(bg_volcano)
      }
      if (actionId === "🏛️ Ruins") {
        setBackground(bg_ruins)
      }
      if (actionId === "🏭 Factory") {
        setBackground(bg_factory)
      }
      if (actionId === "🚢 Shipwreck") {
        setBackground(bg_shipwreck)
      }

      setIsFading(false)
    }, 2000)
  }

  const handleDebug = () => {
    setPlayer(prev => ({
      ...prev,
      EXP: 9,
      stats: {
        ...prev.stats,
        wood: 15, // force wood high enough
        water: 5 // keep water lower than wood
      }
    }))
    setSprite(MONSTERS[player.monType].idle[0]) // reset sprite
  }

  useEffect(() => {
    xRef.current = x
  }, [x])

  useEffect(() => {
    stopIdle() // clear old idle loop
    const newSprites = MONSTERS[player.monType]
    setSprite(newSprites.idle[0])
    startIdle() // start idle animation for new monster
  }, [player.monType])

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-300 p-6 gap-6">
      {/* ===== TOP ROW: STATS + GAME ===== */}
      <div className="flex w-full justify-center gap-6">
        {/* STATS PANEL */}
        <div className="w-64 bg-white rounded-xl shadow-lg p-4 text-sm">
          <h2 className="text-lg font-bold mb-3 capitalize cursor-pointer" onDoubleClick={() => setEditingName(true)}>
            {editingName ? (
              <input
                type="text"
                value={player.nickname}
                onChange={e => setPlayer(prev => ({ ...prev, nickname: e.target.value }))}
                onBlur={() => setEditingName(false)} // exit edit mode when unfocused
                autoFocus
                className="border rounded px-2 py-1 text-sm w-full"
              />
            ) : (
              player.nickname
            )}
          </h2>

          <div className="mb-3">
            <div className="flex justify-between mb-1">
              <span>Level</span>
              <span>{player.level}</span>
            </div>

            <div className="w-full h-3 bg-gray-200 rounded overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all"
                style={{
                  width: `${getExpPercent(player.EXP, player.level)}%`
                }}
              />
            </div>

            <div className="text-xs text-gray-500 mt-1">
              {player.EXP} / {getLevelExpRange(player.level).max} EXP
            </div>
          </div>
          <div className="space-y-1">
            <StatRow label="🔥 Fire" value={player.stats.fire} />
            <StatRow label="🌊 Water" value={player.stats.water} />
            <StatRow label="🌱 Earth" value={player.stats.earth} />
            <StatRow label="🪵 Wood" value={player.stats.wood} />
            <StatRow label="⚙️ Metal" value={player.stats.metal} />
          </div>
          <div className="mt-3 h-48 overflow-y-auto text-xs text-gray-700 whitespace-pre-line">{CREATURE_BLURBS[player.monType]}</div>
        </div>

        {/* GAME FRAME */}
        <div ref={frameRef} className="w-full max-w-4xl h-[70vh] bg-white rounded-xl shadow-lg relative overflow-hidden" style={{ backgroundImage: `url(${background})`, backgroundSize: "cover", backgroundPosition: "center", imageRendering: "pixelated" }}>
          {" "}
          {/* Fade overlay */} <div className={`absolute inset-0 bg-black z-50 transition-opacity duration-2000 ease-in-out ${isFading ? "opacity-100" : "opacity-0"}`} />
          {/* Shadow sprite */}
          <img
            src={sprite}
            alt="Shadow"
            className="absolute bottom-6 w-64 image-rendering-pixelated"
            style={{
              left: x - 10, // shift left
              transform: direction === 1 ? "scaleX(-1)" : "scaleX(1)",
              filter: "brightness(0)", // make it black
              opacity: 0.5, // semi-transparent
              zIndex: 10 // behind main sprite
            }}
          />
          {/* Main sprite */}
          <img
            src={sprite}
            alt="Slime"
            className="absolute bottom-6 w-64 image-rendering-pixelated"
            style={{
              left: x,
              transform: direction === 1 ? "scaleX(-1)" : "scaleX(1)",
              zIndex: 20
            }}
          />
        </div>
      </div>

      {/* ===== BOTTOM ROW: BUTTONS ===== */}
      <div className="w-full max-w-4xl flex justify-between">
        {["🌳 Park", "🌋 Volcano", "🏛️ Ruins", "🏭 Factory", "🚢 Shipwreck"].map(label => {
          const disabled = selectedAction === label

          return (
            <button
              key={label}
              disabled={disabled || isFading}
              onClick={() => handleActionClick(label)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
        ${disabled ? "bg-gray-400 text-gray-700 cursor-not-allowed" : "bg-white text-black hover:bg-gray-200"}`}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* <button onClick={handleDebug} className="px-4 py-2 rounded-lg text-sm font-medium bg-yellow-300 hover:bg-yellow-400">
        Debug: Set EXP=9 & Stats
      </button> */}
    </div>
  )
}
