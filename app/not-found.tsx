import Link from "next/link";
import { Logo } from "@/components/site/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper-soft px-6 text-center">
      <div>
        <Link href="/" className="inline-block text-night">
          <Logo />
        </Link>
        <p className="mt-10 font-mono text-sm font-medium text-brand-red">404</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
          This page flew away.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-night-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-night px-6 py-3 font-semibold text-white hover:bg-night/85">
            Back to home
          </Link>
          <Link href="/#contact" className="rounded-full px-6 py-3 font-semibold text-night hover:bg-white">
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
