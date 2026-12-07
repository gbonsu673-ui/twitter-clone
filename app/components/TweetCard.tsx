"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { useLikes } from "../context/LikesContext";
import type { Tweet } from "../types/tweet";

export default function TweetCard({ tweet }: { tweet: Tweet }) {
  const { user } = useAuth();
  const { likedTweetIds, toggleLike } = useLikes();
  const router = useRouter();

  const liked = likedTweetIds.includes(tweet._id);

  // Everyone else's likes come from the server data, yours comes from Context.
  // That way the number changes the moment you click, before the server answered.
  const othersCount = tweet.likedBy.filter(
    (name) => name !== user?.username,
  ).length;
  const likeCount = othersCount + (liked ? 1 : 0);

  function handleLike() {
    if (!user) {
      router.push("/login"); // friendly UX only. The API checks again!
    }
    toggleLike(tweet._id);
  }

  return (
    <li className="my-3 list-none rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md sm:p-6">
      <div className="flex items-start gap-3">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700"
        >
          {tweet.author.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex min-w-0 items-center gap-1.5">
            <p className="truncate font-bold text-slate-900">{tweet.author}</p>
            <small className="truncate text-sm text-slate-500">
              @{tweet.author}
            </small>
          </div>
          <p className="whitespace-pre-wrap break-words leading-6 text-slate-800">
            {tweet.content}
          </p>
          <div className="mt-4 flex items-center">
            <button
              aria-label={`${liked ? "Unlike" : "Like"} tweet by ${tweet.author}`}
              aria-pressed={liked}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              onClick={handleLike}
              type="button"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {liked ? "❤️" : "♡"}
              </span>
              <span>{likeCount}</span>
            </button>
          </div>
        </div>
      </div>
      {/* your upvote / downvote buttons from Milestone 3 can stay here */}
    </li>
  );
}
