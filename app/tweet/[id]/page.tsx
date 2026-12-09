"use server";
import TweetCard from "@/app/components/TweetCard";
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
      <article className="mx-auto w-full max-w-2xl ">
        <Link
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          href="/explore"
        >
          Back to feed
        </Link>
        <TweetCard key={tweet._id} tweet={tweet} />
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
