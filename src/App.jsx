import { useCallback, useEffect, useRef, useState } from 'react'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import AnalysisResults from './pages/AnalysisResults.jsx'
import Home from './pages/Home.jsx'
import SituationInput from './pages/SituationInput.jsx'
import { analyzeSituation } from './services/analyzeApi.js'
import { SAMPLE_ANALYSIS } from './services/sampleAnalysis.js'

function normalizePath(pathname) {
  if (pathname === '/check') return '/check'
  if (pathname === '/results') return '/results'
  return '/'
}

function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname),
  )
  const [situationData, setSituationData] = useState({
    conversationText: '',
    callDescription: '',
    category: '',
  })
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [apiError, setApiError] = useState('')

  const pendingHashRef = useRef(window.location.hash)
  const shouldMoveFocusRef = useRef(false)
  const abortControllerRef = useRef(null)

  const scrollToHash = useCallback((hash) => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const id = hash.replace(/^#/, '')
    const target = document.getElementById(id)
    if (target) {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }
  }, [])

  const navigate = useCallback(
    (path, hash = '') => {
      const targetPath = normalizePath(path)
      const nextUrl = hash ? `${targetPath}${hash}` : targetPath

      if (targetPath !== '/check') {
        setApiError('')
      }

      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({}, '', nextUrl)
      }

      if (targetPath === currentPath) {
        scrollToHash(hash)
      } else {
        shouldMoveFocusRef.current = !hash
        pendingHashRef.current = hash
        setCurrentPath(targetPath)
      }
    },
    [currentPath, scrollToHash],
  )

  const handleSituationSubmit = useCallback(
    async (submittedValues) => {
      setSituationData(submittedValues)
      setApiError('')
      setIsAnalyzing(true)

      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
      const controller = new AbortController()
      abortControllerRef.current = controller

      try {
        const result = await analyzeSituation(submittedValues, {
          signal: controller.signal,
        })
        setAnalysisResult(result)
        navigate('/results')
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setApiError(
            err?.message ||
              'Unable to complete the analysis right now. Please try again.',
          )
        }
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null
          setIsAnalyzing(false)
        }
      }
    },
    [navigate],
  )

  const handleViewDemo = useCallback(
    (currentValues) => {
      if (currentValues) {
        setSituationData(currentValues)
      }
      setApiError('')
      setAnalysisResult(SAMPLE_ANALYSIS)
      navigate('/results')
    },
    [navigate],
  )

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname)
      pendingHashRef.current = window.location.hash
      shouldMoveFocusRef.current = !window.location.hash
      setCurrentPath(nextPath)
      if (nextPath === currentPath) {
        scrollToHash(window.location.hash)
      }
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [currentPath, scrollToHash])

  useEffect(() => {
    if (currentPath === '/check') {
      document.title = 'Describe Your Situation | ScamBreak'
    } else if (currentPath === '/results') {
      document.title = analysisResult?.isSampleDemo
        ? 'Analysis Results (Sample Demo) | ScamBreak'
        : 'Analysis Results | ScamBreak'
    } else {
      document.title = 'ScamBreak — Stop. Think. Verify.'
    }

    const hash = pendingHashRef.current
    pendingHashRef.current = ''
    scrollToHash(hash)

    if (shouldMoveFocusRef.current) {
      shouldMoveFocusRef.current = false
      const heading = document.querySelector('main h1')
      if (heading) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1')
        }
        heading.focus({ preventScroll: true })
      }
    }
  }, [analysisResult, currentPath, scrollToHash])

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      {currentPath === '/check' && (
        <SituationInput
          initialValues={situationData}
          isAnalyzing={isAnalyzing}
          apiError={apiError}
          onSubmit={handleSituationSubmit}
          onViewDemo={handleViewDemo}
          onNavigate={navigate}
        />
      )}

      {currentPath === '/results' && (
        <AnalysisResults
          submittedSituation={situationData}
          analysis={analysisResult}
          onLoadDemo={() => handleViewDemo()}
          onNavigate={navigate}
        />
      )}

      {currentPath === '/' && <Home onNavigate={navigate} />}

      <Footer />
    </div>
  )
}

export default App
