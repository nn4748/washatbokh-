import { useState } from 'react'
import { PHOTOS } from '../data/photos'
import { RECIPES, type ArtId } from '../data/recipes'
import { useStore } from '../state/store'

/** Warm brand colours for dishes shown without a photograph. */
const FALLBACK_TONE: Partial<Record<ArtId, string>> = {
  jareesh: '#5F7A3E',
  marqooq: '#B63C24',
  masoob: '#C27512',
  molokhia: '#3E5C49',
}

/**
 * Real, openly licensed photo of the dish when we have one. Otherwise (or if
 * the photo fails to load) an intentional typographic card with the dish
 * name, rather than a mismatched or synthetic-looking image.
 */
export function DishImage({
  art,
  label,
  className = '',
  sizes = '(min-width: 900px) 40vw, 100vw',
  eager = false,
}: {
  art: ArtId
  label?: string
  className?: string
  sizes?: string
  eager?: boolean
}) {
  const photo = PHOTOS[art]
  const [failed, setFailed] = useState(false)
  const { state } = useStore()
  if (!photo || failed) {
    const recipe = RECIPES.find((r) => r.art === art)
    return (
      <div
        className={`dish-media dish-fallback ${className}`}
        style={{ ['--tone' as string]: FALLBACK_TONE[art] ?? '#4A3326' }}
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      >
        <span className="dish-fallback__name">{recipe?.title[state.lang] ?? label}</span>
        <span className="dish-fallback__sub">{recipe?.region[state.lang]}</span>
      </div>
    )
  }
  return (
    <img
      className={`dish-media dish-photo ${className}`}
      src={`/photos/${art}-1200.webp`}
      srcSet={`/photos/${art}-640.webp 640w, /photos/${art}-1200.webp 1200w`}
      sizes={sizes}
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: photo.focal }}
      onError={() => setFailed(true)}
    />
  )
}
