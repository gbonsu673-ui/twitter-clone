"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { useLikes } from "../context/LikesContext";
import type { Tweet } from "../types/tweet";

export default function TweetCard({ tweet }: { tweet: Tweet }) {
  const { user } = useAuth();
  const { likedTweetIds, toggleLike } = useLikes();
  const router = useRouter();
  const [downvoteCount, setDownvoteCount] = useState(tweet.downvotes);
  const [downvoting, setDownvoting] = useState(false);
  const [downvoteError, setDownvoteError] = useState("");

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

  async function handleDownvote() {
    setDownvoteError("");
    setDownvoting(true);

    try {
      const response = await fetch(`/api/tweets/${tweet._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "down" }),
      });
      const data: { downvotes?: unknown; error?: unknown } =
        await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.error === "string"
            ? data.error
            : `Could not downvote tweet (HTTP ${response.status})`,
        );
      }
      if (typeof data.downvotes !== "number") {
        throw new Error("The server returned an invalid vote count");
      }

      setDownvoteCount(data.downvotes);
    } catch (err) {
      setDownvoteError(
        err instanceof Error ? err.message : "Could not downvote tweet",
      );
    } finally {
      setDownvoting(false);
    }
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
          <div className="mt-4 flex flex-wrap items-center gap-2">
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
            <button
              aria-label={`Downvote tweet by ${tweet.author}`}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={downvoting}
              onClick={handleDownvote}
              type="button"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                ↓
              </span>
              <span>{downvoteCount}</span>
            </button>
          </div>
          {downvoteError && (
            <p className="mt-2 text-sm text-red-600" role="alert">
              {downvoteError}
            </p>
          )}
        </div>
      </div>
      {/* your upvote / downvote buttons from Milestone 3 can stay here */}
    </li>
  );
}
