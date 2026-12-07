import type { TweetsResponse } from "../types/tweet";
import TweetCard from "./TweetCard";
import Link from "next/link";

async function getTweets(): Promise<TweetsResponse> {
  const res = await fetch("https://dummyjson.com/posts");
  return res.json();
}

export default async function TweetList() {
  const tweets = await getTweets();
  return (
    <div className="m-auto max-w-275 overflow-auto px-10">
      <h1 className="my-4">🐥 Explore Latest Tweets</h1>
      {/* {tweets.posts.map((tweet) => (
        <Link key={tweet._id} href={`/tweet/${tweet._id}`}>
          <TweetCard tweet={tweet} />
        </Link>
      ))} */}
    </div>
  );
}
