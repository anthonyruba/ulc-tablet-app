import { useMemo, type CSSProperties } from 'react'
import './Confetti.css'

const COLORS = ['var(--color-primary)', 'var(--color-success)', 'var(--color-base)', '#ffffff', 'var(--color-primary-light)']

interface Piece {
  id: number
  left: number
  color: string
  duration: number
  delay: number
  size: number
  rotation: number
  drift: number
  round: boolean
}

function generatePieces(count: number): Piece[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    color: COLORS[id % COLORS.length],
    duration: 2.2 + Math.random() * 1.6,
    delay: Math.random() * 0.5,
    size: 6 + Math.random() * 6,
    rotation: Math.random() * 360,
    drift: (Math.random() - 0.5) * 80,
    round: Math.random() > 0.5,
  }))
}

interface ConfettiProps {
  count?: number
}

export default function Confetti({ count = 60 }: ConfettiProps) {
  const pieces = useMemo(() => generatePieces(count), [count])

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={['confetti-piece', piece.round ? 'confetti-piece-round' : ''].join(' ')}
          style={
            {
              left: `${piece.left}%`,
              width: piece.size,
              height: piece.size,
              background: piece.color,
              animationDuration: `${piece.duration}s`,
              animationDelay: `${piece.delay}s`,
              '--rotation': `${piece.rotation}deg`,
              '--drift': `${piece.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
