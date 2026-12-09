"use client";
import { Tweet } from "../types/tweet"; // replaces the inline type from Milestone 3
import { useEffect, useState } from "react";
import TrendingSong from "./TrendingSong";
import { TWEETS_UPDATED_EVENT } from "@/lib/tweets-events";
import Link from "next/link";

export default function TrendingTweets() {
  const [tweets, setTweets] = useState<Tweet[]>([]);

  useEffect(() => {
    async function fetchTweets() {
      const res = await fetch("/api/tweets", { cache: "no-store" });
      const data = await res.json();
      const trendingPosts = data
        .filter(
          (post: Tweet) =>
            data.filter((other: Tweet) => other.upvotes > post.upvotes).length <
            3,
        )
        .sort((a: Tweet, b: Tweet) => b.upvotes - a.upvotes);
      setTweets(trendingPosts);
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
        Trending 🔥
      </h1>
      <ul>
        {tweets.map((tweet) => (
          <Link key={tweet._id} href={`tweet/${tweet._id}`}>
            <TrendingSong tweet={tweet} />
          </Link>
        ))}
      </ul>
    </div>
  );
}
