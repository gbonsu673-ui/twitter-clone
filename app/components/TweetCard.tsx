"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLikes } from "../context/LikesContext";
import type { Tweet } from "../types/tweet";
import Link from "next/link";
import { notifyTweetsUpdated } from "@/lib/tweets-events";

const genreColors: Record<string, string> = {
  pop: "bg-pink-100 text-pink-800 ring-pink-200",
  "hip hop": "bg-violet-100 text-violet-800 ring-violet-200",
  rock: "bg-red-100 text-red-800 ring-red-200",
  electronic: "bg-cyan-100 text-cyan-800 ring-cyan-200",
  "r&b": "bg-amber-100 text-amber-900 ring-amber-200",
  afrobeats: "bg-emerald-100 text-emerald-800 ring-emerald-200",
};

function getMediaPlatform(value: string) {
  try {
    const url = new URL(value);
    const hostname = url.hostname.toLowerCase();

    if (url.protocol !== "https:" || url.username || url.password || url.port) {
      return null;
    }

    if (
      hostname === "youtu.be" ||
      hostname === "youtube.com" ||
      hostname.endsWith(".youtube.com")
    ) {
      return "YouTube";
    }

    if (hostname === "spotify.com" || hostname.endsWith(".spotify.com")) {
      return "Spotify";
    }
  } catch {
    return null;
  }

  return null;
}

export default function TweetCard({ tweet }: { tweet: Tweet }) {
  const { user } = useAuth();
  const { likedTweetIds, toggleLike } = useLikes();
  const router = useRouter();
  const pathname = usePathname();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const liked = likedTweetIds.includes(tweet._id);

  // Everyone else's likes come from the server data, yours comes from Context.
  // That way the number changes the moment you click, before the server answered.
  const othersCount = tweet.likedBy.filter(
    (name) => name !== user?.username,
  ).length;
  const likeCount = othersCount + (liked ? 1 : 0);
  const mediaPlatform =
    typeof tweet.url === "string" ? getMediaPlatform(tweet.url) : null;

  // disable like button if the user is also the author of the post
  const isDisabled = tweet.author === user?.username;

  async function handleDelete() {
    setIsDeleting(true);
    setDeleteError(null);

    try {
      const response = await fetch(`/api/tweets/${tweet._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const result: { error?: string } = await response.json();
        throw new Error(
          result.error ?? "Unable to delete this recommendation.",
        );
      }

      notifyTweetsUpdated();
      if (pathname === `/tweet/${tweet._id}`) {
        router.replace("/");
      } else {
        router.refresh();
      }
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "Unable to delete this recommendation.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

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
          {tweet.title && (
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {tweet.title}
              </h2>
              {tweet.genre && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
                    genreColors[tweet.genre.toLowerCase()] ??
                    "bg-slate-100 text-slate-700 ring-slate-200"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-current"
                  />
                  {tweet.genre}
                </span>
              )}
            </div>
          )}
          <Link href={`/tweet/${tweet._id}`}>
            <p className="whitespace-pre-wrap wrap-break-word leading-6 text-slate-800">
              {tweet.content}
            </p>
          </Link>
          {mediaPlatform && (
            <a
              className="mt-3 inline-flex max-w-full items-center gap-2 break-all rounded-lg bg-slate-50 px-3 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-50 hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              href={tweet.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>Open on {mediaPlatform}</span>
              <svg
                aria-hidden="true"
                className="h-4 w-4 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M14 3h7v7M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
            </a>
          )}
          <div className="mt-4 flex items-center">
            <button
              aria-label={`${liked ? "Unlike" : "Like"} tweet by ${tweet.author}`}
              aria-pressed={liked}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              onClick={handleLike}
              disabled={isDisabled}
              type="button"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {liked ? "❤️" : "♡"}
              </span>
              <span>{likeCount}</span>
            </button>
            {user?.username === tweet.author && (
              <button
                className="rounded-full px-3 py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
                disabled={isDeleting}
                onClick={handleDelete}
                type="button"
              >
                {isDeleting ? "Deleting…" : "Delete"}
              </button>
            )}
          </div>
          {deleteError && (
            <p className="mt-2 text-sm text-rose-700" role="alert">
              {deleteError}
            </p>
          )}
        </div>
      </div>
    </li>
  );
}
