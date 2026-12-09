// components/Header.tsx
"use client";

import Link from "next/link";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, loading, logout } = useAuth();
  const navLinkClassName =
    "relative rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-sky-500 after:transition-transform after:duration-200 after:content-[''] hover:after:scale-x-100";

  return (
    <header className="sticky top-0 z-50 h-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          className="group flex items-center gap-2.5 rounded-full text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500"
          href="/"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-xl font-bold text-white transition group-hover:bg-sky-600">
            E
          </span>
          <span>Écoute</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-2">
          <Link className={navLinkClassName} href="/">
            Home
          </Link>

          <Link className={navLinkClassName} href="/explore">
            Explore
          </Link>
          {loading ? null : user ? (
            <>
              <Link className={navLinkClassName} href="/share_song">
                Post Song
              </Link>
              <Link
                className={`${navLinkClassName} max-w-36 truncate px-4 font-semibold hover:bg-sky-50 sm:max-w-none`}
                href="/profile"
              >
                @{user.username}
              </Link>
              <button
                className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-800 transition hover:border-sky-500 hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                onClick={logout}
                type="button"
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              className="rounded-full bg-sky-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              href="/login"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
