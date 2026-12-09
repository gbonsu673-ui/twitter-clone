"use server";
// import Link from "next/link";
// import { Suspense } from "react";
import { Tweet } from "@/app/types/tweet";
import Link from "next/link";
import { Suspense } from "react";

interface TweetDetailsProps {
  params: Promise<{ id: string }>;
}

async function getTweet(id: string): Promise<Tweet> {
  const host =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;

  const baseUrl = host ? `https://${host}` : "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/tweets/${id}`);
  return res.json();
}

async function TweetDetail({ params }: TweetDetailsProps) {
  const { id } = await params;
  const tweet = await getTweet(id);
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-8 sm:px-6">
      <article className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Link
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          href="/"
        >
          Back to feed
        </Link>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {tweet.title}
          </h1>
          <span className="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold capitalize text-sky-700">
            {tweet.genre}
          </span>
        </div>
        <p className="mb-5 text-sm text-slate-500">
          Shared by{" "}
          <span className="font-semibold text-slate-700">{tweet.author}</span>
        </p>
        <p className="whitespace-pre-wrap break-words leading-7 text-slate-800">
          {tweet.content}
        </p>
        {tweet.url && (
          <p className="mt-5 text-sm text-slate-600">
            <a
              className="font-semibold text-sky-700 underline decoration-sky-200 underline-offset-4 hover:text-sky-800 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              href={tweet.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              Listen to “{tweet.title}”
            </a>
            .
          </p>
        )}
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-200">
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M12 19V5m-7 7 7-7 7 7" />
          </svg>
          Likes: {tweet.upvotes}
        </p>
      </article>
    </main>
  );
}

export default async function TweetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main>
      <Suspense
        fallback={
          <div className="flex min-h-[calc(100vh-5rem)] items-start justify-center bg-slate-50 px-4 pt-8">
            <p
              className="rounded-2xl border border-slate-200 bg-white px-8 py-6 text-center font-medium text-slate-600 shadow-sm"
              role="status"
            >
              Loading…
            </p>
          </div>
        }
      >
        <TweetDetail params={params} />
      </Suspense>
    </main>
  );
}
