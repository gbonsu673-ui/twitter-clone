"use client";
import { type FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function TweetForm() {
  const [content, setContent] = useState<string>("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!success) return;

    const timeoutId = window.setTimeout(() => setSuccess(false), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [success]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccess(false);
    const response = await fetch("/api/tweets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (response.status === 401) {
      router.push("/login"); // not logged in → go log in
      return;
    }

    if (response.ok) {
      setSuccess(true);
    }
  }
  return (
    <>
      <form
        className="m-auto max-w-275 overflow-auto px-10 py-6 flex flex-col sm:flex-row gap-4"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="What's happening?"
          className="w-full flex-1"
          onChange={(event) => setContent(event.target.value)}
        />
        <button
          className="rounded-md  bg-sky-500 px-4 py-2 text-white"
          type="submit"
        >
          Tweet
        </button>
      </form>
      {success && (
        <div
          aria-live="polite"
          className="mx-auto mt-3 flex max-w-275 items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          role="status"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="m5 12 4 4L19 6" />
          </svg>
          <span>Your tweet has been added successfully.</span>
        </div>
      )}
    </>
  );
}
