import TrendingTweets from "./components/TrendingTweets";
import TweetList from "./components/TweetList";
import CreateSongButton from "./components/CreateSongButton";
import { Suspense } from "react";
import TweetForm from "./components/TweetForm";

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-6 px-4 py-8 sm:px-6 xl:grid-cols-5">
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
          <section
            aria-label="Tweet feed"
            className="order-1 min-w-0 xl:col-span-3"
          >
            <TweetList />
          </section>

          <section
            aria-label="Trending tweets"
            className="order-2 min-w-0 xl:col-span-2 xl:sticky xl:top-24 xl:self-start"
          >
            <TrendingTweets />

            <CreateSongButton />
          </section>
          {/* <section
            aria-label="Compose a tweet"
            className="order-3 min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2 xl:sticky xl:top-24 xl:self-start"
          >
            <TweetForm />
          </section> */}
        </Suspense>
      </div>
    </main>
  );
}
