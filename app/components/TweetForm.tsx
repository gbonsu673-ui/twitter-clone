"use client";
import { type FormEvent, useEffect, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { notifyTweetsUpdated } from "@/lib/tweets-events";

const genres = ["pop", "hip hop", "rock", "electronic", "r&b", "afrobeats"];

function isSupportedMediaUrl(value: string) {
  if (!value) return true;

  try {
    const parsedUrl = new URL(value);
    const hostname = parsedUrl.hostname.toLowerCase();
    const supportedHost =
      hostname === "youtu.be" ||
      hostname === "youtube.com" ||
      hostname.endsWith(".youtube.com") ||
      hostname === "spotify.com" ||
      hostname.endsWith(".spotify.com");

    return (
      parsedUrl.protocol === "https:" &&
      !parsedUrl.username &&
      !parsedUrl.password &&
      !parsedUrl.port &&
      supportedHost
    );
  } catch {
    return false;
  }
}

export default function TweetForm() {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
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
    if (!isSupportedMediaUrl(url)) {
      setUrlError("Enter a valid HTTPS link from YouTube or Spotify.");
      return;
    }

    setUrlError("");
    const response = await fetch("/api/tweets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, genre, url, content }),
    });

    if (response.status === 401) {
      router.push("/login"); // not logged in → go log in
      return;
    }

    if (response.ok) {
      setSuccess(true);
      setTitle("");
      setGenre("");
      setUrl("");
      setUrlError("");
      setContent("");
      notifyTweetsUpdated();
      redirect("/");
    }
  }
  return (
    <>
      <form
        className="m-auto flex max-w-275 flex-col gap-6 p-5 sm:p-8"
        onSubmit={handleSubmit}
      >
        <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
          <div
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Share a track
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add a song and share what you think.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Track title
            <input
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-normal text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
              maxLength={280}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Name this track"
              required
              type="text"
              value={title}
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
            Genre
            <select
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-normal text-slate-900 outline-none transition hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
              onChange={(event) => setGenre(event.target.value)}
              required
              value={genre}
            >
              <option disabled value="">
                Choose a genre
              </option>
              {genres.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">
            YouTube or Spotify link
            <input
              aria-describedby={urlError ? "media-url-error" : "media-url-hint"}
              aria-invalid={Boolean(urlError)}
              className={`w-full rounded-xl border bg-slate-50 px-4 py-3 text-base font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                urlError
                  ? "border-red-300 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-200 hover:border-slate-300 focus:border-sky-500 focus:ring-sky-100"
              }`}
              onChange={(event) => setUrl(event.target.value)}
              onBlur={() => {
                if (!isSupportedMediaUrl(url)) {
                  setUrlError(
                    "Enter a valid HTTPS link from YouTube or Spotify.",
                  );
                } else {
                  setUrlError("");
                }
              }}
              placeholder="https://"
              type="url"
              value={url}
            />
            {urlError ? (
              <span
                className="text-sm font-normal text-red-600"
                id="media-url-error"
                role="alert"
              >
                {urlError}
              </span>
            ) : (
              <span
                className="text-xs font-normal text-slate-500"
                id="media-url-hint"
              >
                Use a secure YouTube or Spotify link.
              </span>
            )}
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700 sm:col-span-2">
            Your post
            <textarea
              className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-base font-normal leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-sky-500 focus:bg-white focus:ring-4 focus:ring-sky-100"
              maxLength={280}
              onChange={(event) => setContent(event.target.value)}
              placeholder="What's your take on this track?"
              required
              value={content}
            />
          </label>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-5">
          <button
            className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-600 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:scale-[0.98]"
            type="submit"
          >
            Share track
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
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </form>
      {success && (
        <div
          aria-live="polite"
          className="mx-5 mb-6 mt-0 flex max-w-275 items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 shadow-sm sm:mx-8"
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
