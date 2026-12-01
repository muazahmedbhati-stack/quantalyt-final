"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { QuantalytLogo } from "@/components/brand/QuantalytLogo";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log clean diagnostic digest without exposing stack traces in the interface
    console.error("[Quantalyt Runtime Error]", {
      name: error.name,
      digest: error.digest ?? "unavailable",
    });
  }, [error]);

  return (
    <section className="relative overflow-hidden border-b border-[#24242C] bg-[#050505] py-24 sm:py-32">
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-8 flex h-16 w-16 items-center justify-center border border-[#24242C] bg-[#101014]">
          <QuantalytLogo variant="symbol" size="md" />
        </div>

        <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#8B2CFF]">
          Temporary Interruption
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Something Interrupted This View.
        </h1>

        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          An unexpected error occurred while rendering this page. You can retry the request or
          return to the homepage.
        </p>

        {error.digest && (
          <p className="mt-4 border border-[#24242C] bg-[#101014] px-3 py-1 font-mono-label text-[11px] text-[#71717A]">
            Reference ID: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex h-11 items-center justify-center gap-2 bg-[#8B2CFF] px-6 text-sm font-medium text-white transition-colors hover:bg-[#5B20FF] cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center border border-[#24242C] bg-[#101014] px-6 text-sm font-medium text-white transition-colors hover:border-[#A1A1AA]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
