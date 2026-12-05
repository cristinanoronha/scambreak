import { useEffect, useRef, useState } from 'react'
import { SITUATION_CATEGORIES } from '../services/sampleAnalysis.js'
import { validateSituationForm } from '../utils/validateAnalysis.js'

function SituationInput({
  initialValues,
  isAnalyzing = false,
  apiError = '',
  onSubmit,
  onViewDemo,
  onNavigate,
}) {
  const [conversationText, setConversationText] = useState(
    initialValues.conversationText || '',
  )
  const [callDescription, setCallDescription] = useState(
    initialValues.callDescription || '',
  )
  const [category, setCategory] = useState(initialValues.category || '')
  const [validationError, setValidationError] = useState('')
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false)

  const errorBannerRef = useRef(null)
  const apiErrorBannerRef = useRef(null)
  const conversationRef = useRef(null)

  useEffect(() => {
    if (apiError && apiErrorBannerRef.current) {
      apiErrorBannerRef.current.focus()
    }
  }, [apiError])

  const handleConversationChange = (event) => {
    const nextValue = event.target.value
    setConversationText(nextValue)
    if (validationError && !validateSituationForm(nextValue, callDescription)) {
      setValidationError('')
    }
  }

  const handleCallChange = (event) => {
    const nextValue = event.target.value
    setCallDescription(nextValue)
    if (validationError && !validateSituationForm(conversationText, nextValue)) {
      setValidationError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (isAnalyzing) return

    setHasSubmittedAttempt(true)

    const error = validateSituationForm(conversationText, callDescription)
    if (error) {
      setValidationError(error)
      requestAnimationFrame(() => {
        if (errorBannerRef.current) {
          errorBannerRef.current.focus()
        } else {
          conversationRef.current?.focus()
        }
      })
      return
    }

    setValidationError('')
    onSubmit({
      conversationText: conversationText.trim(),
      callDescription: callDescription.trim(),
      category,
    })
  }

  const handleBackHome = (event) => {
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
    onNavigate('/')
  }

  const isInvalid = Boolean(validationError)

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Progress" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
            <li>
              <a
                href="/"
                onClick={handleBackHome}
                className="text-sky-900 underline-offset-4 hover:underline"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li aria-current="step" className="font-semibold text-slate-950">
              Situation Input
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li className="text-slate-500">Analysis Results</li>
          </ol>
        </nav>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
          <p className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-900">
            Step 1 of 2 — Share what happened
          </p>

          <h1
            id="page-heading"
            tabIndex={-1}
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 outline-none sm:text-4xl"
          >
            Let&apos;s understand what&apos;s happening.
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700">
            Use either option below—you can paste messages you received,
            describe a phone call, or include both. Do not worry about exact
            formatting.
          </p>

          {isInvalid && (
            <div
              ref={errorBannerRef}
              role="alert"
              tabIndex={-1}
              className="mt-6 flex items-start gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-red-950 outline-none"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div>
                <p className="text-sm font-bold text-red-950">
                  More information needed
                </p>
                <p id="situation-validation-error" className="mt-1 text-sm">
                  {validationError}
                </p>
              </div>
            </div>
          )}

          {apiError && (
            <div
              ref={apiErrorBannerRef}
              role="alert"
              tabIndex={-1}
              className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-red-950 outline-none"
            >
              <div className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-bold text-red-950">
                    Unable to complete live AI analysis
                  </p>
                  <p className="mt-1 text-sm">{apiError}</p>
                  {onViewDemo && (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          onViewDemo({
                            conversationText: conversationText.trim(),
                            callDescription: callDescription.trim(),
                            category,
                          })
                        }
                        className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-amber-400 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-950 transition-colors duration-150 hover:bg-amber-100 motion-reduce:transition-none"
                      >
                        View Sample Demonstration Instead (Not Live AI)
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-8 space-y-8"
            aria-labelledby="page-heading"
          >
            {/* Method A: Paste a suspicious conversation */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="conversation-text"
                className="text-base font-bold text-slate-950"
              >
                A. Paste a suspicious conversation
              </label>
              <p id="conversation-help" className="text-sm text-slate-700">
                Supports WhatsApp chats, SMS texts, emails, or social media
                direct messages.
              </p>
              <textarea
                ref={conversationRef}
                id="conversation-text"
                name="conversationText"
                rows={6}
                value={conversationText}
                onChange={handleConversationChange}
                disabled={isAnalyzing}
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={
                  isInvalid
                    ? 'conversation-help situation-validation-error'
                    : 'conversation-help'
                }
                placeholder="Example: 'Your bank account will be suspended in 2 hours. Click this link or transfer your balance immediately...'"
                className={`mt-1 w-full min-h-36 resize-y rounded-xl border bg-white px-4 py-3 text-base leading-relaxed text-slate-900 placeholder:text-slate-500 disabled:bg-slate-50 disabled:text-slate-600 ${
                  isInvalid ? 'border-red-600' : 'border-slate-500'
                }`}
              />
            </div>

            {/* Method B: Describe a suspicious phone call */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="call-description"
                className="text-base font-bold text-slate-950"
              >
                B. Describe a suspicious phone call
              </label>
              <p id="call-help" className="text-sm text-slate-700">
                Explain who the caller claimed to be, what they said happened,
                and what they demanded you do.
              </p>
              <textarea
                id="call-description"
                name="callDescription"
                rows={5}
                value={callDescription}
                onChange={handleCallChange}
                disabled={isAnalyzing}
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={
                  isInvalid
                    ? 'call-help situation-validation-error'
                    : 'call-help'
                }
                placeholder="Example: 'Someone called claiming to be from Cyber Crime, said my ID was in an illegal parcel, and told me to stay on video call and pay a deposit...'"
                className={`mt-1 w-full min-h-32 resize-y rounded-xl border bg-white px-4 py-3 text-base leading-relaxed text-slate-900 placeholder:text-slate-500 disabled:bg-slate-50 disabled:text-slate-600 ${
                  isInvalid ? 'border-red-600' : 'border-slate-500'
                }`}
              />
            </div>

            {/* Optional Category Selector */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="situation-category"
                className="text-base font-bold text-slate-950"
              >
                Situation category{' '}
                <span className="font-normal text-slate-600">(Optional)</span>
              </label>
              <p id="category-help" className="text-sm text-slate-700">
                If you recognise the type of situation, you can choose it below,
                or leave this blank.
              </p>
              <select
                id="situation-category"
                name="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                disabled={isAnalyzing}
                aria-describedby="category-help"
                className="mt-1 min-h-12 w-full rounded-xl border border-slate-500 bg-white px-4 py-2.5 text-base text-slate-900 disabled:bg-slate-50 disabled:text-slate-600 sm:max-w-md"
              >
                <option value="">Select a category (optional)</option>
                {SITUATION_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Privacy Note reminder */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-300 bg-slate-100 p-4">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 h-5 w-5 shrink-0 text-sky-900"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <p className="text-sm leading-relaxed text-slate-700">
                <strong className="font-semibold text-slate-950">
                  Privacy Note:
                </strong>{' '}
                Submitted conversations are not stored in this MVP. Never upload
                private or intimate images.
              </p>
            </div>

            {/* Loading status announcement */}
            {isAnalyzing && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm font-medium text-sky-950"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="h-5 w-5 shrink-0 animate-spin text-sky-900 motion-reduce:animate-none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    className="opacity-25"
                  />
                  <path d="M12 2a10 10 0 0 1 10 10" />
                </svg>
                <span>
                  Checking for psychological manipulation tactics and preparing
                  safe next steps...
                </span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a
                href="/"
                onClick={handleBackHome}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-900 no-underline transition-colors duration-150 hover:bg-slate-100 motion-reduce:transition-none"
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
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                <span>Back to Home</span>
              </a>

              <button
                type="submit"
                disabled={isAnalyzing}
                aria-busy={isAnalyzing ? 'true' : undefined}
                aria-describedby={
                  hasSubmittedAttempt && isInvalid
                    ? 'situation-validation-error'
                    : undefined
                }
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-sky-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition-[background-color,box-shadow,scale] duration-150 ease-out hover:bg-sky-800 hover:shadow-md active:scale-[0.98] disabled:cursor-wait disabled:bg-sky-800/80 disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <span>
                  {isAnalyzing
                    ? 'Analysing Situation...'
                    : 'Analyse My Situation'}
                </span>
                {!isAnalyzing && (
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
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}

export default SituationInput
