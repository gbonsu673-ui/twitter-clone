import Link from "next/link";
import TweetForm from "../components/TweetForm";

export default function ShareSongPage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center px-4 py-8 sm:px-6">
        <div className="mb-4 w-full max-w-2xl">
          <Link
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            href="/"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="m15 18-6-6 6-6M9 12h12" />
            </svg>
            Back to feed
          </Link>
        </div>
        <section
          aria-label="Compose a tweet"
          className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <TweetForm />
        </section>
      </div>
    </main>
  );
}
