// Silhouette d'avion orientée vers la droite, centrée sur (0,0).
export const AVION_D =
  'M16 0 L-6 -3 L-11 -14 L-15 -14 L-12 -3 L-17 -2.5 L-20 -7 L-23 -7 L-21 0 L-23 7 L-20 7 L-17 2.5 L-12 3 L-15 14 L-11 14 L-6 3 Z'

export function Avion({ color = '#F4F6FA', size = 26, className }) {
  return (
    <svg className={className} width={size} height={size * 0.92} viewBox="-24 -13 42 26" aria-hidden="true">
      <path d={AVION_D} fill={color} />
    </svg>
  )
}

export function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFB020" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 16 22 6l-6 14-3-6-6-1Z" />
    </svg>
  )
}
