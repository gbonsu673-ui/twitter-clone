"use client";
import TweetCard from "../components/TweetCard";
import { Tweet } from "../types/tweet"; // replaces the inline type from Milestone 3
import { useEffect, useState } from "react";
import { TWEETS_UPDATED_EVENT } from "@/lib/tweets-events";

export default function TweetList() {
  const [tweets, setTweets] = useState<Tweet[]>([]);

  useEffect(() => {
    async function fetchTweets() {
      const res = await fetch("/api/tweets", { cache: "no-store" });
      const data = await res.json();
      setTweets(data);
    }
    fetchTweets();
    window.addEventListener(TWEETS_UPDATED_EVENT, fetchTweets);

    return () => {
      window.removeEventListener(TWEETS_UPDATED_EVENT, fetchTweets);
    };
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
        Song Recommendations 💥
      </h1>
      <ul>
        {tweets.map((tweet) => (
          <TweetCard key={tweet._id} tweet={tweet} />
        ))}
      </ul>
    </div>
  );
}
