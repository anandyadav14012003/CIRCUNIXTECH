import logoUrl from '../assets/logo.png'

// Brand mark (hexagon with CT) from src/assets/logo.png. Replace that file to change the logo everywhere.
export function LogoMark({ size = 48 }) {
  return <img src={logoUrl} width={size} height={size} alt="" aria-hidden="true" decoding="async" className="block" />
}

export default function Logo({ className = '' }) {
  return (
    <a href="#home" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Circunix Tech home">
      <LogoMark />
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Circunix<span className="text-gradient"> Tech</span>
      </span>
    </a>
  )
}
