"use client";
import React from "react";
import TweetList from "../components/TweetList";
import TweetForm from "../components/TweetForm";
import { useAuth } from "../context/AuthContext";

export default function ExplorePage() {
  const { user } = useAuth();
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-6 px-4 py-8 sm:px-6 xl:grid-cols-5">
        <section className="order-1 min-w-0 xl:col-span-3">
          <TweetList />
        </section>

        {user && (
          <section className="order-2 min-w-0 xl:col-span-2 xl:sticky xl:top-24 xl:self-start">
            <h1 className="mb-4 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">{`Let's hear it, ${user.username} 👌`}</h1>
            <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <TweetForm />
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
