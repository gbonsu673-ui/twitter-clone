import type { Tweet } from "../types/tweet";

export default function TrendingSong({ tweet }: { tweet: Tweet }) {
  return (
    <li className="my-3 list-none overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 shadow-sm transition hover:border-violet-200 hover:bg-violet-50/30 hover:shadow-md">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <span className="inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold capitalize text-violet-700 ring-1 ring-inset ring-violet-100">
            {tweet.genre}
          </span>
          <h2 className="mt-3 truncate text-lg font-bold tracking-tight text-slate-900">
            {tweet.title}
          </h2>
          <p className="mt-1 truncate text-sm text-slate-500">
            by <span className="font-medium text-slate-700">{tweet.author}</span>
          </p>
        </div>
        <div
          className="flex shrink-0 flex-col items-center rounded-xl bg-slate-50 px-3 py-2 text-slate-600"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-violet-600"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="m5 12 7-7 7 7M12 5v14" />
          </svg>
          <span className="mt-1 text-sm font-bold tabular-nums">
            {tweet.upvotes}
          </span>
          <span className="text-[0.65rem] font-medium uppercase tracking-wide text-slate-400">
            votes
          </span>
        </div>
      </div>
    </li>
  );
}
