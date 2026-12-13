import type { CSSProperties } from 'react'
import type { Visual } from '../data/types'
import { asset, photos } from '../lib/site'
import { BotanicalPlate } from './BotanicalPlate'

interface Props {
  visual: Visual
  /** sizes attribute for responsive selection */
  sizes?: string
  priority?: boolean
  className?: string
  /** CSS aspect-ratio for the frame, e.g. "4 / 5"; omit to fill parent */
  ratio?: string
  /** Override crop focus */
  focus?: string
  /** Mark as decorative (alt="") when the adjacent text already names it */
  decorative?: boolean
  style?: CSSProperties
  zoom?: number
}

/** A framed photograph. Falls back to an illustrated botanical plate when no
    licensed photograph is available for the slot. */
export function Photo({ visual, sizes = '100vw', priority, className = '', ratio, focus, decorative, style, zoom }: Props) {
  const rec = photos[visual.key]
  const frameStyle: CSSProperties = { ...(ratio ? { aspectRatio: ratio } : null), ...style }
  const alt = decorative ? '' : (rec?.alt ?? visual.alt)

  return (
    <div className={`photo ${ratio ? '' : 'photo--fill'} ${className}`} style={frameStyle}>
      {rec ? (
        <img
          src={asset(`images/${rec.file}-1600.webp`)}
          srcSet={`${asset(`images/${rec.file}-800.webp`)} 800w, ${asset(`images/${rec.file}-1600.webp`)} 1600w`}
          sizes={sizes}
          width={rec.w}
          height={rec.h}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={{
            objectPosition: focus ?? visual.focus ?? '50% 50%',
            ...(zoom ? { transform: `scale(${zoom})`, transformOrigin: focus ?? visual.focus ?? '50% 50%' } : null),
          }}
        />
      ) : (
        <BotanicalPlate motif={visual.motif} tones={visual.tones} seed={visual.key} label={decorative ? undefined : alt} />
      )}
    </div>
  )
}
