import { PHOTOS } from '../data/photos'
import { RECIPES } from '../data/recipes'
import { DishImage } from '../components/DishImage'
import { useStore } from '../state/store'

export function Credits() {
  const { state, t } = useStore()
  const L = state.lang
  const withPhoto = RECIPES.filter((r) => PHOTOS[r.art])
  const drawn = RECIPES.filter((r) => !PHOTOS[r.art])
  return (
    <div className="credits">
      <header className="page-head">
        <h1 tabIndex={-1}>{t.footer.creditsTitle}</h1>
        <p className="page-head__lede">{t.footer.creditsLede}</p>
      </header>
      <ul className="credits__list">
        {withPhoto.map((r) => {
          const p = PHOTOS[r.art]!
          return (
            <li key={r.id} className="credit">
              <span className="credit__thumb"><DishImage art={r.art} sizes="96px" /></span>
              <div>
                <p className="credit__dish">{r.title[L]}</p>
                <p className="small">
                  {t.footer.photoBy}: <bdi>{p.creator}</bdi> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer license">{p.license}</a> ·{' '}
                  <a href={p.page} target="_blank" rel="noopener noreferrer">{t.footer.creditsSource}</a>
                </p>
                <p className="muted small" lang="en" dir="ltr">“{p.title}”</p>
              </div>
            </li>
          )
        })}
      </ul>
      <p className="muted credits__note">
        {t.footer.creditsDrawn} ({drawn.map((r) => r.title[L]).join(L === 'ar' ? '، ' : ', ')})
      </p>
    </div>
  )
}
