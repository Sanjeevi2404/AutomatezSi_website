import Link from "next/link";
import type { ReactNode } from "react";
import { AmbientEmeraldBackdrop } from "@/components/EffectsAndUI";
import { Navbar } from "@/components/Navbar";
import { SupportEmailLink } from "@/components/SupportEmailLink";

export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  columns = 2,
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  updated: string;
  columns?: 2 | 3;
  children: ReactNode;
}) {
  const gridClass =
    columns === 3
      ? "legal-content mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      : "legal-content mt-10 grid gap-6 md:grid-cols-2";

  return (
    <div className="relative flex min-h-screen flex-col text-white">
      <AmbientEmeraldBackdrop />
      <Navbar />
      <main className="flex-1 pb-20 pt-32 text-white sm:pb-24 sm:pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C084FC] transition-colors hover:text-white"
          >
            ← Back to AutomatezSI CRM
          </Link>

          <header className="mt-6 border-b border-[#8B5CF6]/15 pb-8">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B5B0C9] sm:text-lg">
              {description}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[#94A3B8]">
              Last updated: {updated}
            </p>
          </header>

          <article className={gridClass}>{children}</article>

          <div className="glass-card glass-card-hover mt-8 flex flex-col gap-3 rounded-3xl p-6 text-sm text-[#B5B0C9] sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p>
              Questions or privacy requests? Email{" "}
              <SupportEmailLink className="font-medium text-[#C084FC] underline decoration-[#C084FC]/45 underline-offset-4 transition-colors hover:text-white" />
              .
            </p>
            <Link
              href="/"
              className="text-xs font-semibold uppercase tracking-wider text-[#C084FC] transition-colors hover:text-white"
            >
              Return to Home →
            </Link>
          </div>
        </div>
      </main>
      <footer className="border-t border-[#8B5CF6]/15 bg-[#080512]/95 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 text-sm text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-xs text-[#64748B]">
            © DO365 Technologies Pvt Ltd — AutomatezSI CRM
          </p>
          <nav aria-label="Legal navigation" className="flex flex-wrap gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[#C084FC]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#C084FC]">
              Terms of Service
            </Link>
            <Link href="/data-deletion" className="transition-colors hover:text-[#C084FC]">
              User Data Deletion
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
