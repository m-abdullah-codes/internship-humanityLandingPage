import { useEffect } from 'react'
import { ScrollTrigger } from '../lib/gsapSetup'
import { PageReadyContext } from '../context/PageReadyContext'
import { usePageLoader } from '../hooks/usePageLoader'
import './PageLoader.css'

function PageLoader({ children }) {
  const { isReady, isExiting, showLoader } = usePageLoader()

  useEffect(() => {
    document.body.classList.toggle('is-loading', showLoader)

    return () => {
      document.body.classList.remove('is-loading')
    }
  }, [showLoader])

  useEffect(() => {
    const initialLoader = document.getElementById('initial-loader')
    initialLoader?.remove()
  }, [])

  useEffect(() => {
    if (!isReady) return

    ScrollTrigger.refresh()
  }, [isReady])

  return (
    <PageReadyContext.Provider value={isReady}>
      {showLoader && (
        <div
          className={`page-loader${isExiting ? ' page-loader--exit' : ''}`}
          role="status"
          aria-live="polite"
          aria-label="Loading site"
        >
          <div className="page-loader__inner">
            <img
              className="page-loader__logo"
              src="/logos-and-icons/Logo.png"
              alt=""
              width={72}
              height={62}
            />
            <div className="page-loader__ring" aria-hidden="true" />
            <p className="page-loader__label">Loading</p>
          </div>
        </div>
      )}

      <div className={isReady ? undefined : 'page-content--loading'} aria-hidden={!isReady}>
        {children}
      </div>
    </PageReadyContext.Provider>
  )
}

export default PageLoader
