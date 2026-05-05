import Link from "next/link";
import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description: string;
  error?: string;
  children: ReactNode;
  footerHref: string;
  footerLabel: string;
  footerText: string;
};

export function AuthCard({
  title,
  description,
  error,
  children,
  footerHref,
  footerLabel,
  footerText,
}: AuthCardProps) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="space-y-2">
          <h1 className="font-semibold text-2xl text-zinc-950">{title}</h1>
          <p className="text-sm text-zinc-600">{description}</p>
        </div>

        {error ? (
          <p className="mt-5 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-rose-700 text-sm">
            {error}
          </p>
        ) : null}

        <div className="mt-6">{children}</div>

        <p className="mt-6 text-center text-sm text-zinc-600">
          {footerText}{" "}
          <Link
            href={footerHref}
            className="font-medium text-zinc-950 underline underline-offset-4"
          >
            {footerLabel}
          </Link>
        </p>
      </div>
    </main>
  );
}
