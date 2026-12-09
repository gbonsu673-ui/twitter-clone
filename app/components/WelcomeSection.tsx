import Link from "next/link";

export default function WelcomeSection() {
  return (
    <div
      aria-labelledby="welcome-heading"
      className="relative isolate overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-cyan-50 mt-4 px-6 py-10 shadow-sm sm:px-10 sm:py-14 lg:px-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl"
      />
      <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-sky-500"
            />
            A community for music lovers
          </span>
          <h1
            className="mt-6 max-w-2xl text-4xl leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl"
            id="welcome-heading"
          >
            Find your next favorite song.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Share the tracks you love, discover recommendations from other
            listeners, and connect through music.
          </p>
          <Link
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            href="/explore"
          >
            Explore songs
            <span aria-hidden="true" className="text-lg leading-none">
              →
            </span>
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto flex aspect-square w-full max-w-64 items-center justify-center rounded-full bg-slate-900 p-5 shadow-xl shadow-sky-900/15"
        >
          <div className="flex h-full w-full items-center justify-center rounded-full border border-white/15">
            <div className="flex h-4/5 w-4/5 items-center justify-center rounded-full border border-white/20">
              <div className="flex h-3/5 w-3/5 items-center justify-center rounded-full border border-white/25">
                <div className="h-5 w-5 rounded-full bg-sky-400 ring-8 ring-slate-900" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
