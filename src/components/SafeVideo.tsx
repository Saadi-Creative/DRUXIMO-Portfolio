import { useState } from 'react'

interface SafeVideoProps {
  src: string | null
  poster: string | null
  title: string
  className?: string
  controls?: boolean
  loop?: boolean
  muted?: boolean
  autoPlay?: boolean
  playsInline?: boolean
  preload?: 'none' | 'metadata' | 'auto'
}

export function SafeVideo({
  src,
  poster,
  title,
  className,
  controls = true,
  loop = false,
  muted = false,
  autoPlay = false,
  playsInline = false,
  preload = 'none',
}: SafeVideoProps) {
  const [failed, setFailed] = useState(false)

  if (!src) {
    return null
  }

  if (failed) {
    return poster ? (
      <img className={className} src={poster} alt={title} />
    ) : null
  }

  return (
    <video
      className={className}
      poster={poster ?? undefined}
      controls={controls}
      loop={loop}
      muted={muted}
      autoPlay={autoPlay}
      playsInline={playsInline}
      preload={preload}
      aria-label={title}
      onError={() => setFailed(true)}
    >
      <source src={src} type="video/mp4" />
      Your browser does not support HTML video.
    </video>
  )
}
