"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Quantalyt Critical Boundary]", {
      name: error.name,
      digest: error.digest ?? "unavailable",
    });
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-[#050505] px-4 text-white antialiased">
        <div className="w-full max-w-lg border border-[#24242C] bg-[#101014] p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B2CFF]">
            System Recovery
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white">
            Unable to Display This Application State.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
            A critical interface interruption occurred. Please reload or return to the homepage.
          </p>
          {error.digest && (
            <p className="mt-4 font-mono text-[11px] text-[#71717A]">
              Reference: {error.digest}
            </p>
          )}
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex h-10 items-center justify-center bg-[#8B2CFF] px-5 text-sm font-medium text-white hover:bg-[#5B20FF] cursor-pointer"
            >
              Reload Application
            </button>
            <button
              type="button"
              onClick={() => window.location.assign("/")}
              className="inline-flex h-10 items-center justify-center border border-[#24242C] bg-[#050505] px-5 text-sm font-medium text-white hover:border-[#A1A1AA] cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
