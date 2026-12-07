import TweetForm from "./components/TweetForm";
import TweetList from "./components/TweetList";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:px-6">
        <section
          aria-label="Compose a tweet"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <TweetForm />
        </section>
        <section aria-label="Tweet feed" className="min-w-0 px-10">
          <Suspense
            fallback={
              <p
                className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-500"
                role="status"
              >
                Loading tweets…
              </p>
            }
          >
            <TweetList />
          </Suspense>
        </section>
      </div>
    </main>
  );
}
