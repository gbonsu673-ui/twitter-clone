// app/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, register } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // action is either login or register from the context
  async function submit(
    action: (username: string, password: string) => Promise<void>,
  ) {
    setError("");
    try {
      await action(username, password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 sm:px-6 lg:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-12 h-72 w-72 rounded-full bg-sky-100 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -right-20 h-96 w-96 rounded-full bg-blue-100 blur-3xl"
      />

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/70 ring-1 ring-slate-200 md:grid-cols-2">
        <section className="flex flex-col justify-between bg-sky-500 p-8 text-white sm:p-12 lg:p-14">
          <div>
            <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-2xl font-bold">
              t
            </div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-100">
              Your world, connected
            </p>
            <h1 className="max-w-sm text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Happening now.
            </h1>
            <p className="mt-5 max-w-sm text-lg leading-8 text-sky-50">
              Join the conversation and see what people are talking about.
            </p>
          </div>
          <p className="mt-12 text-sm text-sky-100">
            A little bird told us you belong here.
          </p>
        </section>

        <section className="p-8 sm:p-12 lg:p-14">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Log in or register
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Welcome back. Your timeline is waiting.
            </p>
          </div>

          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              submit(login);
            }}
          >
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-slate-700"
                htmlFor="username"
              >
                Username
              </label>
              <input
                autoComplete="username"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                id="username"
                placeholder="Your username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-slate-700"
                htmlFor="password"
              >
                Password
              </label>
              <input
                autoComplete="current-password"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                id="password"
                placeholder="Password (min. 8 characters)"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            {error && (
              <p
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                role="alert"
              >
                {error}
              </p>
            )}

            <div className="space-y-3 pt-2">
              <button
                className="w-full rounded-full bg-sky-500 px-5 py-3 font-bold text-white transition hover:bg-sky-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                type="submit"
              >
                Log in
              </button>
              <button
                className="w-full rounded-full border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800 transition hover:border-sky-500 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                type="button"
                onClick={() => submit(register)}
              >
                Create an account
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            By continuing, you agree to keep the conversation kind and
            respectful.
          </p>
        </section>
      </div>
    </main>
  );
}
