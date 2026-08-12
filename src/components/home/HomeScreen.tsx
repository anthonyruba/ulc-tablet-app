import type { ComponentType, SVGProps } from 'react'
import type { AppointmentType } from '../../types'
import { ClipboardCheckIcon, DropletIcon, VideoCameraIcon } from './icons'
import './HomeScreen.css'

interface Tile {
  type: AppointmentType
  title: string
  description: string
  Icon: ComponentType<SVGProps<SVGSVGElement>>
}

const TILES: Tile[] = [
  {
    type: 'blood-draw',
    title: 'Request Blood Draw',
    description: 'Schedule a lab visit to draw and process bloodwork.',
    Icon: DropletIcon,
  },
  {
    type: 'good-faith-exam',
    title: 'Good Faith Exam',
    description: 'Schedule the in-person exam required before treatment.',
    Icon: ClipboardCheckIcon,
  },
  {
    type: 'telehealth',
    title: 'Schedule Telehealth Appointment',
    description: 'Book a video visit with a provider.',
    Icon: VideoCameraIcon,
  },
]

interface HomeScreenProps {
  onSelect: (type: AppointmentType) => void
}

export default function HomeScreen({ onSelect }: HomeScreenProps) {
  return (
    <div className="home">
      <h1 className="home-title text-h2-bold">Start a Visit</h1>
      <p className="home-subtitle text-body-md">Choose what the customer needs today.</p>
      <div className="home-tiles">
        {TILES.map((tile) => (
          <button key={tile.type} type="button" className="home-tile" onClick={() => onSelect(tile.type)}>
            <span className="home-tile-icon">
              <tile.Icon />
            </span>
            <span className="home-tile-title text-h4-bold">{tile.title}</span>
            <span className="home-tile-desc text-body-sm">{tile.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
