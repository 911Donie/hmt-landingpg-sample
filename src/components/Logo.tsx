import { Link } from 'react-router-dom'
import { university } from '../data/site'

export default function Logo({ onClick, compact = false }: { onClick?: () => void; compact?: boolean }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-3 no-underline" aria-label={`${university.name}, ${university.school}: home`}>
      <svg viewBox="0 0 44 52" className={compact ? 'h-10 w-8 shrink-0' : 'h-12 w-10 shrink-0 sm:h-14 sm:w-12'} aria-hidden>
        <path d="M22 2 41 10v16c0 12-8 20-19 24C11 46 3 38 3 26V10Z" fill="#101D2C" />
        <path d="M22 6 37 12.5v13.3c0 9.6-6.4 16-15 19.3-8.6-3.3-15-9.7-15-19.3V12.5Z" fill="none" stroke="#C6A46A" strokeWidth="1" />
        <text x="22" y="32" textAnchor="middle" fontFamily="Libre Caslon Text, Georgia, serif" fontSize="17" fill="#C6A46A">A</text>
      </svg>
      <span className="leading-tight">
        <span className={`block font-serif text-navy ${compact ? 'text-lg' : 'text-xl sm:text-[1.6rem]'}`}>{university.name}</span>
        <span className={`block text-muted ${compact ? 'text-[12px]' : 'text-[13px] sm:text-sm'}`}>{university.school}</span>
      </span>
    </Link>
  )
}
