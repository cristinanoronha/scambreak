const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Share',
    description: 'Paste a suspicious conversation or describe a phone call.',
  },
  {
    step: '2',
    title: 'Understand',
    description: 'AI identifies psychological manipulation tactics.',
  },
  {
    step: '3',
    title: 'Protect',
    description: 'Receive an explanation and practical next steps.',
  },
]

const MANIPULATION_SIGNALS = [
  {
    title: 'Fear and intimidation',
    description:
      'Threats of arrest, legal action, account closure, or immediate harm designed to make you panic.',
    iconPath: (
      <>
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </>
    ),
  },
  {
    title: 'False authority and impersonation',
    description:
      'Claiming to be a bank, government agency, tech support team, or trusted contact to demand compliance.',
    iconPath: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </>
    ),
  },
  {
    title: 'Urgency and pressure',
    description:
      'Insisting you act within minutes or hours so you do not have time to pause, verify, or check details.',
    iconPath: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
  },
  {
    title: 'Secrecy and isolation',
    description:
      'Telling you not to talk to family, friends, or your bank, keeping you isolated from a second opinion.',
    iconPath: (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    ),
  },
  {
    title: 'Emotional and financial coercion',
    description:
      'Using guilt, romance, false kindness, or promises of reward to push you toward sending money or sensitive details.',
    iconPath: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 11h-6" />
      </>
    ),
  },
]

function Home({ onNavigate }) {
  const handleCheckClick = (event) => {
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
    onNavigate('/check')
  }

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-900">
              Hook-stage scam intervention
            </p>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Stop. Think. Verify.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
              Scammers don&apos;t just steal money. They manipulate trust, fear
              and emotions. ScamBreak helps you recognise the manipulation
              before it&apos;s too late.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="/check"
                onClick={handleCheckClick}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-sky-900 px-6 py-3.5 text-base font-semibold text-white no-underline shadow-sm transition-[background-color,box-shadow,scale] duration-150 ease-out hover:bg-sky-800 hover:shadow-md active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
              >
                <span>Check a Suspicious Situation</span>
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
              </a>

              <a
                href="/#how-it-works"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('/', '#how-it-works')
                }}
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 no-underline transition-colors duration-150 hover:bg-slate-100 hover:text-slate-950 motion-reduce:transition-none"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Three simple steps to slow down pressure and evaluate a suspicious
            interaction before you respond.
          </p>
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-900 text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-slate-950">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* What ScamBreak Looks For Section */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              What ScamBreak looks for
            </h2>
            <p className="mt-2 text-base text-slate-700">
              During the early hook stage, scammers rely on predictable
              emotional triggers to cloud judgement.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MANIPULATION_SIGNALS.map((signal) => (
              <li
                key={signal.title}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-sky-900">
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
                    {signal.iconPath}
                  </svg>
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-950">
                    {signal.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {signal.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Privacy Note Section */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl border border-slate-300 bg-slate-100 p-5 sm:flex-row sm:items-start sm:p-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-sky-900">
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
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-950">Privacy Note</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              Submitted conversations are not stored in this MVP. ScamBreak does
              not keep a database of your messages or require an account.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
