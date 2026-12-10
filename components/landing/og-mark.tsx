/* Logo de NexoGym para imágenes generadas con next/og (solo estilos en línea). */
export function OgMark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <rect width="32" height="32" rx="9" fill="#1f5ed9" />
      <circle cx="12.5" cy="16" r="5.5" fill="none" stroke="#fafafa" strokeWidth="2.6" />
      <circle
        cx="19.5"
        cy="16"
        r="5.5"
        fill="none"
        stroke="#fafafa"
        strokeOpacity="0.7"
        strokeWidth="2.6"
      />
    </svg>
  )
}
