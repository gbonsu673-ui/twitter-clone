import TrendingTweets from "./components/TrendingTweets";
import TweetForm from "./components/TweetForm";
import TweetList from "./components/TweetList";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50">
      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-start gap-6 px-4 py-8 sm:px-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)]">
        <Suspense
          fallback={
            <p
              className="col-span-full rounded-2xl border border-slate-200 bg-white p-6 text-slate-500"
              role="status"
            >
              Loading tweets…
            </p>
          }
        >
          <section aria-label="Tweet feed" className="order-1 min-w-0">
            <TweetList />
          </section>
          <section
            aria-label="Compose a tweet"
            className="order-2 min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <TweetForm />
          </section>
          <section aria-label="Trending tweets" className="order-3 min-w-0">
            <TrendingTweets />
          </section>
        </Suspense>
      </div>
    </main>
  );
}
