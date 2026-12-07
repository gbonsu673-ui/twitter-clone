"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TweetForm() {
  const [content, setContent] = useState<string>("");
  const router = useRouter();

  async function handleOnClick() {
    const response = await fetch("/api/tweets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (response.status === 401) {
      router.push("/login"); // not logged in → go log i
    }
  }
  return (
    <form className="m-auto max-w-275 overflow-auto px-10 py-6 flex flex-col sm:flex-row gap-4">
      <input
        type="text"
        placeholder="What's happening?"
        className="w-full flex-1"
        onChange={(event) => setContent(event.target.value)}
      />
      <button
        className="rounded-md bg-blue-500 px-4 py-2 text-white"
        onClick={handleOnClick}
      >
        Tweet
      </button>
    </form>
  );
}
