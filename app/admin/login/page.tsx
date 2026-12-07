"use client";

import { Loader2, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/site/logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
      });
      if (res.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      const body = await res.json().catch(() => ({}));
      setError(
        res.status === 429
          ? "Too many attempts. Please wait a minute and try again."
          : (body.errors?.email?.[0] ?? body.message ?? "Login failed.")
      );
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex justify-center text-night">
          <Logo />
        </div>
        <form
          onSubmit={onSubmit}
          className="mt-8 space-y-5 rounded-2xl border border-paper-line bg-white p-8 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-brand-red" />
            <h1 className="font-display text-xl font-semibold text-night">Admin sign in</h1>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-night">Email</span>
            <input name="email" type="email" required autoComplete="username" className="admin-input" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-night">Password</span>
            <input name="password" type="password" required autoComplete="current-password" className="admin-input" />
          </label>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-night py-3 font-semibold text-white transition hover:bg-night/85 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign in
          </button>
        </form>
      </div>
    </main>
  );
}
