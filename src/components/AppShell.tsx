import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ErrorBoundary } from './ErrorBoundary'
import { ThemeToggle } from './ThemeToggle'
import { MOUNTAIN_SPRITE, PixelArt } from './PixelArt'
import './AppShell.css'

type NavItem = { to: string; label: string; match: (path: string) => boolean; feature?: boolean }

const NAV: NavItem[] = [
  { to: '/', label: 'Tổng quan', match: (p) => p === '/' },
  { to: '/lo-trinh', label: 'Lộ trình', match: (p) => p.startsWith('/lo-trinh'), feature: true },
  { to: '/chuong', label: 'Chuyên đề', match: (p) => p.startsWith('/chuong') || p.startsWith('/bai') },
  { to: '/thi', label: 'Thi thử', match: (p) => p.startsWith('/thi') },
  { to: '/lich-su', label: 'Lịch sử', match: (p) => p.startsWith('/lich-su') },
]

export function AppShell() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const first = useRef(true)

  // After client-side navigation, move focus to the new page for keyboard / screen-reader users.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="shell">
      <a className="skip-link" href="#main">
        Bỏ qua tới nội dung
      </a>
      <header className="topbar">
        <div className="topbar__inner">
          <Link to="/" className="brand" aria-label="Ôn thi IT1110E — Tổng quan">
            <BrandMark />
            <span className="brand__name">
              Ôn thi <span className="brand__code">IT1110E</span>
            </span>
          </Link>
          <nav className="mainnav" aria-label="Điều hướng chính">
            <ul>
              {NAV.map((item) => {
                const active = item.match(pathname)
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={['mainnav__link', active && 'is-active', item.feature && 'mainnav__link--feature']
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.feature && (
                        <span className="mainnav__icon" aria-hidden="true">
                          <PixelArt sprite={MOUNTAIN_SPRITE} palette={{ '#': 'currentColor', '+': 'var(--color-mark)' }} px={1.5} />
                        </span>
                      )}
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="topbar__actions">
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main id="main" ref={mainRef} tabIndex={-1} className="shell__main">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
    </div>
  )
}

/** Two offset tiles — the two-tone of the Python mark, without copying it. */
function BrandMark() {
  return (
    <svg className="brand__mark" width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="2" y="2" width="15" height="15" rx="4" className="brand__tile brand__tile--a" />
      <rect x="11" y="11" width="15" height="15" rx="4" className="brand__tile brand__tile--b" />
    </svg>
  )
}
