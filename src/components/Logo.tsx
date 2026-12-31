import { Link } from 'react-router-dom'
import { university } from '../data/site'

export default function Logo({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-3 no-underline" aria-label={`${university.name}, ${university.school}: home`}>
      <img
        src="/images/ustudy-logo.svg"
        alt=""
        width={426}
        height={317}
        className={`w-auto shrink-0 ${compact ? 'h-16' : 'h-14 sm:h-[72px]'}`}
      />
      <span className="leading-tight">
        <span className={`block font-serif text-navy ${compact ? 'text-lg' : 'text-xl sm:text-[1.6rem]'}`}>{university.name}</span>
        <span className={`block text-muted ${compact ? 'text-[12px]' : 'text-[13px] sm:text-sm'}`}>{university.school}</span>
      </span>
    </Link>
  )
}
