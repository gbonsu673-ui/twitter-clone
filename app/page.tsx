import TweetForm from "./components/TweetForm";
import TweetList from "./components/TweetList";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={<p>Loading tweets…</p>}>
        <TweetForm />
        <TweetList />
      </Suspense>
    </main>
  );
}
