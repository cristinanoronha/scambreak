import { useEffect, useRef, useState } from 'react'

function Navbar({ currentPath, onNavigate }) {
  const headerRef = useRef(null)
  const innerRef = useRef(null)
  const menuRef = useRef(null)
  const [isWide, setIsWide] = useState(false)

  useEffect(() => {
    const header = headerRef.current
    const inner = innerRef.current
    const menu = menuRef.current
    if (!header || !inner || !menu) return

    let lastCollapsedWidth = 0
    let frameId = null

    const syncLayout = (forceMeasure = false) => {
      const currentWidth = header.clientWidth
      const currentlyWide = header.classList.contains('is-wide')

      if (!forceMeasure && !currentlyWide && currentWidth <= lastCollapsedWidth) {
        return
      }

      const wasOpen =
        !currentlyWide &&
        typeof menu.matches === 'function' &&
        menu.matches(':popover-open')

      header.classList.add('is-measuring', 'is-wide')
      menu.removeAttribute('popover')

      const fits = inner.scrollWidth <= inner.clientWidth

      if (fits) {
        setIsWide(true)
      } else {
        header.classList.remove('is-wide')
        menu.setAttribute('popover', 'auto')
        lastCollapsedWidth = currentWidth
        setIsWide(false)

        if (wasOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover()
          } catch {
            // Ignore if popover cannot be reopened in current state
          }
        }
      }

      if (frameId !== null) {
        cancelAnimationFrame(frameId)
      }
      frameId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring')
      })
    }

    syncLayout(true)

    const observer = new ResizeObserver(() => {
      syncLayout(false)
    })
    observer.observe(header)
    observer.observe(menu)

    return () => {
      observer.disconnect()
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
      }
    }
  }, [])

  const closeMobileMenu = () => {
    const menu = menuRef.current
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        if (menu.matches(':popover-open')) {
          menu.hidePopover()
        }
      } catch {
        // Ignore if already closed
      }
    }
  }

  const handleRouteClick = (event, path, hash = '') => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    event.preventDefault()
    closeMobileMenu()
    onNavigate(path, hash)
  }

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="header-inner">
        <a
          href="/"
          onClick={(e) => handleRouteClick(e, '/')}
          className="inline-flex items-center gap-2.5 rounded-lg text-slate-900 no-underline"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-900 text-white shadow-xs">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M10 9v6" />
              <path d="M14 9v6" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-950">
            ScamBreak
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <span>Menu</span>
          </button>

          <ul ref={menuRef} id="site-menu" className="site-menu" popover="auto">
            <li>
              <a
                href="/"
                aria-current={currentPath === '/' ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, '/')}
                className="nav-link w-full"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/#how-it-works"
                onClick={(e) => handleRouteClick(e, '/', '#how-it-works')}
                className="nav-link w-full"
              >
                How It Works
              </a>
            </li>
            <li>
              <a
                href="/check"
                aria-current={currentPath === '/check' ? 'page' : undefined}
                onClick={(e) => handleRouteClick(e, '/check')}
                className="nav-cta w-full"
              >
                Check a Suspicious Situation
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
