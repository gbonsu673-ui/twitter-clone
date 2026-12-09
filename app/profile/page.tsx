// app/profile/page.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Tweet } from "../types/tweet";
import TweetCard from "../components/TweetCard";
import { TWEETS_UPDATED_EVENT } from "@/lib/tweets-events";
import Link from "next/link";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [likedPosts, setLikedPosts] = useState<Tweet[]>([]);

  useEffect(() => {
    // Wait until loading is over, otherwise logged-in users get bounced too
    if (!loading && !user) {
      router.replace("/login");
    }

    async function fetchTweets() {
      const res = await fetch("/api/tweets", { cache: "no-store" });
      const data: Tweet[] = await res.json();
      const username = user?.username;

      const userPosts = username
        ? data.filter((post) => post.author === username)
        : [];
      setLikedPosts(userPosts);
    }
    fetchTweets();
    window.addEventListener(TWEETS_UPDATED_EVENT, fetchTweets);

    return () => {
      window.removeEventListener(TWEETS_UPDATED_EVENT, fetchTweets);
    };
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-8 sm:px-6">
        <p
          className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 text-slate-500 shadow-sm"
          role="status"
        >
          Loading profile…
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Link
          className="m-3 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          href="/explore"
        >
          Back to feed
        </Link>
        <div aria-hidden="true" className="h-36 bg-slate-100 sm:h-48" />

        <section aria-label="Profile information" className="px-5 pb-6 sm:px-8">
          <div className="-mt-14 mb-4 flex items-end justify-between sm:-mt-16">
            <div
              aria-hidden="true"
              className="flex h-28 w-28 items-center justify-center rounded-full bg-sky-950 text-4xl font-bold text-white ring-4 ring-white sm:h-32 sm:w-32 sm:text-5xl"
            >
              {user.username.charAt(0).toUpperCase()}
            </div>
            <span className="mb-1 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-xs font-bold tracking-widest text-sky-700">
              YOUR PROFILE
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {user.username}
          </h1>
          <p className="mt-1 text-slate-500">@{user.username}</p>
          <p className="mt-4 text-sm leading-6 text-slate-600 sm:text-base">
            Only logged-in users get to see this page.
          </p>
        </section>

        <div className="border-t border-slate-200 px-5 py-4 sm:px-8">
          <p className="text-sm font-bold text-slate-800">Profile</p>
        </div>
      </div>
      <section
        aria-label="Liked posts"
        className="mx-auto mt-6 w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      >
        <h2 className="border-b border-slate-200 px-5 py-4 text-sm font-bold text-slate-800 sm:px-8">
          Liked posts
        </h2>
        <ul className="px-5 py-2 sm:px-8">
          {likedPosts.map((tweet) => (
            <TweetCard key={tweet._id} tweet={tweet} />
          ))}
        </ul>
      </section>
    </main>
  );
}
