import Link from "next/link";
import React from "react";

export default function CreateSongButton() {
  return (
    <div className="mt-5 font-medium">
      <p className="my-2">Tell others what you are listening to 😊...</p>
      <Link href="/share_song">
        <button className="rounded-full bg-sky-500 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-600 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 active:scale-[0.98]">
          Share a Track
        </button>
      </Link>
    </div>
  );
}
