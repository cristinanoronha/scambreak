import { RISK_LEVELS } from '../services/sampleAnalysis.js'
import { validateAnalysisResponse } from '../utils/validateAnalysis.js'

const RISK_STYLE_MAP = {
  'High Risk': {
    container: 'border-red-300 bg-red-50 text-red-950',
    badge: 'bg-red-800 text-white',
    description:
      'Strong signs of psychological pressure, intimidation, or urgent demands that need immediate caution.',
  },
  Suspicious: {
    container: 'border-amber-300 bg-amber-50 text-amber-950',
    badge: 'bg-amber-800 text-white',
    description:
      'Warning signs are present. Slow down and verify through an independent channel before responding.',
  },
  'No Clear Red Flags': {
    container: 'border-emerald-300 bg-emerald-50 text-emerald-950',
    badge: 'bg-emerald-800 text-white',
    description:
      'No obvious manipulation tactics were found in the text provided, though you should still stay cautious.',
  },
}

function RiskIcon({ level }) {
  if (level === 'High Risk') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 shrink-0 text-red-800"
      >
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    )
  }

  if (level === 'Suspicious') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 shrink-0 text-amber-800"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 shrink-0 text-emerald-800"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function AnalysisResults({ submittedSituation, analysis, onLoadDemo, onNavigate }) {
  const handleLinkClick = (event, path) => {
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
    onNavigate(path)
  }

  const hasInput = Boolean(
    submittedSituation?.conversationText || submittedSituation?.callDescription,
  )

  const validation = analysis ? validateAnalysisResponse(analysis) : null

  if (!analysis || !validation?.valid) {
    return (
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h1
              id="results-heading"
              tabIndex={-1}
              className="text-2xl font-extrabold tracking-tight text-slate-950 outline-none sm:text-3xl"
            >
              No Analysis Ready Yet
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-700">
              {analysis && !validation?.valid
                ? 'The analysis response could not be verified. Please return to the input page and try again.'
                : 'Share a suspicious message or phone call description first so ScamBreak can analyse it for psychological manipulation.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/check"
                onClick={(e) => handleLinkClick(e, '/check')}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-sky-800"
              >
                Go to Situation Input
              </a>
              {onLoadDemo && (
                <button
                  type="button"
                  onClick={onLoadDemo}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-amber-400 bg-amber-50 px-5 py-2.5 text-sm font-semibold text-amber-950 hover:bg-amber-100"
                >
                  View Sample Demo Instead
                </button>
              )}
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 no-underline hover:bg-slate-100"
              >
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const verifiedAnalysis = validation.data
  const activeRiskLevel = verifiedAnalysis.riskLevel
  const riskStyle =
    RISK_STYLE_MAP[activeRiskLevel] || RISK_STYLE_MAP['Suspicious']

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Progress" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 sm:text-sm">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="text-sky-900 underline-offset-4 hover:underline"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li>
              <a
                href="/check"
                onClick={(e) => handleLinkClick(e, '/check')}
                className="text-sky-900 underline-offset-4 hover:underline"
              >
                Situation Input
              </a>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li aria-current="step" className="font-semibold text-slate-950">
              Analysis Results
            </li>
          </ol>
        </nav>

        <header className="mb-8">
          <h1
            id="results-heading"
            tabIndex={-1}
            className="text-3xl font-extrabold tracking-tight text-slate-950 outline-none sm:text-4xl"
          >
            Situation Analysis Results
          </h1>
          <p className="mt-2 text-base text-slate-700">
            Review the psychological tactics identified and clear next steps to
            stay safe.
          </p>
        </header>

        {/* Prominent Sample Demonstration Notice (only shown when viewing sample demo) */}
        {verifiedAnalysis.isSampleDemo && (
          <section
            aria-labelledby="demo-notice-heading"
            className="mb-8 rounded-2xl border-2 border-amber-400 bg-amber-50 p-5 text-amber-950 sm:p-6"
          >
            <div className="flex items-start gap-3.5">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-0.5 h-6 w-6 shrink-0 text-amber-800"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <div>
                <h2
                  id="demo-notice-heading"
                  className="text-base font-bold text-amber-950"
                >
                  Sample Demonstration Data — Not Live AI Analysis
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-amber-950">
                  You are viewing fixed sample demonstration results, not a live
                  Gemini AI analysis of your submitted text.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Submitted Input Summary */}
        <section
          aria-labelledby="submitted-summary-heading"
          className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2
              id="submitted-summary-heading"
              className="text-lg font-bold text-slate-950"
            >
              Your Submitted Details
            </h2>
            <a
              href="/check"
              onClick={(e) => handleLinkClick(e, '/check')}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-sky-900 no-underline transition-colors duration-150 hover:bg-slate-100 motion-reduce:transition-none"
            >
              Edit Situation Input
            </a>
          </div>

          {hasInput ? (
            <div className="mt-4 space-y-3 text-sm text-slate-700">
              {submittedSituation.category && (
                <p>
                  <strong className="font-semibold text-slate-950">
                    Selected category:
                  </strong>{' '}
                  {submittedSituation.category}
                </p>
              )}
              {submittedSituation.conversationText && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    Conversation text
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-slate-900">
                    {submittedSituation.conversationText}
                  </p>
                </div>
              )}
              {submittedSituation.callDescription && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                    Phone call description
                  </p>
                  <p className="mt-1 whitespace-pre-wrap text-slate-900">
                    {submittedSituation.callDescription}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-700">
              No situation text was entered.{' '}
              <a
                href="/check"
                onClick={(e) => handleLinkClick(e, '/check')}
                className="font-semibold text-sky-900 underline underline-offset-4"
              >
                Go to Situation Input
              </a>{' '}
              to enter a message or phone call description.
            </p>
          )}
        </section>

        <div className="space-y-8">
          {/* 1. Risk Assessment */}
          <section
            aria-labelledby="risk-assessment-heading"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <h2
              id="risk-assessment-heading"
              className="text-xl font-bold text-slate-950 sm:text-2xl"
            >
              1. Risk Assessment
            </h2>

            <div className={`mt-5 rounded-xl border p-5 ${riskStyle.container}`}>
              <div className="flex flex-wrap items-center gap-3">
                <RiskIcon level={activeRiskLevel} />
                <span
                  className={`inline-flex items-center rounded-full px-3.5 py-1 text-sm font-bold ${riskStyle.badge}`}
                >
                  {activeRiskLevel}
                </span>
                {verifiedAnalysis.isSampleDemo && (
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    (Sample Demo)
                  </span>
                )}
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed">
                {verifiedAnalysis.summary}
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                {riskStyle.description}
              </p>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
                Risk scale
              </p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-3">
                {RISK_LEVELS.map((level) => {
                  const isCurrent = level === activeRiskLevel
                  return (
                    <li
                      key={level}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm ${
                        isCurrent
                          ? 'border-slate-900 bg-slate-900 font-bold text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span>{level}</span>
                      {isCurrent && (
                        <span className="text-xs font-semibold uppercase">
                          Current
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>

          {/* 2. Manipulation Fingerprint */}
          <section
            aria-labelledby="fingerprint-heading"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <h2
              id="fingerprint-heading"
              className="text-xl font-bold text-slate-950 sm:text-2xl"
            >
              2. Manipulation Fingerprint
            </h2>
            <p className="mt-2 text-sm text-slate-700 sm:text-base">
              Psychological tactics detected and the supporting phrases used to
              create pressure.
            </p>

            {verifiedAnalysis.detectedTactics.length > 0 ? (
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {verifiedAnalysis.detectedTactics.map((item, idx) => (
                  <li
                    key={`${item.tactic}-${idx}`}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-5"
                  >
                    <div>
                      <h3 className="text-base font-bold text-slate-950">
                        {item.tactic}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {item.explanation}
                      </p>
                    </div>

                    <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-xs font-semibold text-slate-600">
                        {verifiedAnalysis.isSampleDemo
                          ? 'Sample evidence (Demo scenario)'
                          : 'Supporting evidence from your input'}
                      </p>
                      <blockquote className="mt-1 text-sm italic text-slate-900">
                        {item.evidence}
                      </blockquote>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                No clear psychological manipulation tactics were identified in
                the submitted text.
              </p>
            )}
          </section>

          {/* 3. Pressure Timeline */}
          <section
            aria-labelledby="timeline-heading"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <h2
              id="timeline-heading"
              className="text-xl font-bold text-slate-950 sm:text-2xl"
            >
              3. Pressure Timeline
            </h2>
            <p className="mt-2 text-sm text-slate-700 sm:text-base">
              Order of manipulation tactics observed. Only events supported by
              the submitted situation are listed—no missing stages are assumed.
            </p>

            {verifiedAnalysis.pressureTimeline.length > 0 ? (
              <ol className="mt-6 space-y-4">
                {verifiedAnalysis.pressureTimeline.map((event) => (
                  <li
                    key={`${event.step}-${event.stage}`}
                    className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-900 text-sm font-bold text-white">
                      {event.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-950">
                          {event.stage}
                        </h3>
                        <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-900">
                          {event.tactic}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {event.description}
                      </p>
                      {event.evidence && (
                        <p className="mt-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 sm:text-sm">
                          <span className="font-semibold text-slate-600">
                            {verifiedAnalysis.isSampleDemo
                              ? 'Sample quote: '
                              : 'Evidence: '}
                          </span>
                          <span className="italic">{event.evidence}</span>
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                No sequential pressure or escalation stages were identified in
                the submitted information.
              </p>
            )}
          </section>

          {/* 4. Next Safe Move */}
          <section
            aria-labelledby="next-safe-move-heading"
            className="rounded-2xl border-2 border-sky-900 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-900 text-white">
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
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <h2
                id="next-safe-move-heading"
                className="text-xl font-bold text-slate-950 sm:text-2xl"
              >
                4. Next Safe Move
              </h2>
            </div>

            <div className="mt-5 rounded-xl border border-sky-200 bg-sky-50 p-4 sm:p-5">
              <p className="text-xs font-bold tracking-wide text-sky-900 uppercase">
                Immediate safety action
              </p>
              <p className="mt-1 text-base font-semibold leading-relaxed text-slate-950">
                {verifiedAnalysis.nextSafeMove}
              </p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-base font-bold text-slate-950">
                  What to avoid doing
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-800">
                  {verifiedAnalysis.whatNotToDo.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-base font-bold text-slate-950">
                  How to verify safely
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-800">
                  {verifiedAnalysis.verificationGuidance.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Analysis Explanation */}
          <section
            aria-labelledby="explanation-heading"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <h2
              id="explanation-heading"
              className="text-xl font-bold text-slate-950 sm:text-2xl"
            >
              5. Analysis Explanation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-800">
              {verifiedAnalysis.summary}
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm leading-relaxed text-slate-700">
                <strong className="font-semibold text-slate-950">
                  Confidence &amp; uncertainty:
                </strong>{' '}
                {verifiedAnalysis.uncertainty}
              </p>
            </div>
          </section>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="/check"
            onClick={(e) => handleLinkClick(e, '/check')}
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
            <span>Back to Situation Input</span>
          </a>

          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sky-900 px-6 py-3 text-base font-semibold text-white no-underline shadow-sm transition-colors duration-150 hover:bg-sky-800 motion-reduce:transition-none"
          >
            Back to Home
          </a>
        </div>
      </div>
    </main>
  )
}

export default AnalysisResults
