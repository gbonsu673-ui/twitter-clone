import type { TweetsResponse } from "./types/tweet";
import TweetCard from "./components/TweetCard";
import Link from "next/link";
import { Suspense } from "react";

async function getTweets(): Promise<TweetsResponse> {
  const res = await fetch("https://dummyjson.com/posts");
  return res.json();
}

async function TweetList() {
  const tweets = await getTweets();
  return (
    <>
      {tweets.posts.map((tweet) => (
        <Link key={tweet.id} href={`/tweet/${tweet.id}`}>
          <TweetCard tweet={tweet} />
        </Link>
      ))}
    </>
  );
}

export default function HomePage() {
  return (
    <main>
      <h1>🐥 Latest Tweets</h1>
      <Suspense fallback={<p>Loading tweets…</p>}>
        <TweetList />
      </Suspense>
    </main>
  );
}

// Milestone 2

// "use client";
// import { useState } from "react";

// export default function HomePage() {
//   const [info, setInfo] = useState<string>("");

//   async function handleOnClick() {
//     const response = await fetch("/api/hello", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ text: info }),
//     });

//     const result = await response.json();
//     console.log(result);
//   }
//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="Type anything..."
//         onChange={(event) => setInfo(event.target.value)}
//       />
//       <button onClick={handleOnClick}>Send</button>
//     </div>
//   );
// }
