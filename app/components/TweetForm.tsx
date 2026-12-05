"use client";
import { useState } from "react";

export default function TweetForm() {
  const [info, setInfo] = useState<string>("");

  async function handleOnClick() {
    const response = await fetch("/api/hello", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: info }),
    });

    const result = await response.json();
    console.log(result);
  }
  return (
    <form className="m-auto max-w-275 overflow-auto px-10 my-4 flex flex-col sm:flex-row gap-4">
      <input
        type="text"
        placeholder="What's happening?"
        className="w-full flex-1"
        onChange={(event) => setInfo(event.target.value)}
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
