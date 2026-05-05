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
      <div className="rounded-lg border border-[#dfe5db] bg-[#fffdf8] p-6 shadow-sm">
        <div className="space-y-2">
          <h1 className="font-semibold text-2xl text-[#20251f]">{title}</h1>
          <p className="text-[#667064] text-sm">{description}</p>
        </div>

        {error ? (
          <p className="mt-5 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-rose-700 text-sm">
            {error}
          </p>
        ) : null}

        <div className="mt-6">{children}</div>

        <p className="mt-6 text-center text-[#667064] text-sm">
          {footerText}{" "}
          <Link
            href={footerHref}
            className="font-medium text-[#173f35] underline underline-offset-4"
          >
            {footerLabel}
          </Link>
        </p>
      </div>
    </main>
  );
}
