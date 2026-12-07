"use client";
import TweetCard from "../components/TweetCard";
import { Tweet } from "../types/tweet"; // replaces the inline type from Milestone 3
import { useEffect, useState } from "react";

export default function TweetList() {
  const [tweets, setTweets] = useState<Tweet[]>([]);

  useEffect(() => {
    async function fetchTweets() {
      const res = await fetch("/api/tweets");
      const data = await res.json();
      setTweets(data);
    }
    fetchTweets();
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
        Explore Tweets
      </h1>
      <ul>
        {tweets.map((tweet) => (
          <TweetCard key={tweet._id} tweet={tweet} />
        ))}
      </ul>
    </div>
  );
}
