"use client";

import { RiAlertLine, RiHome5Line, RiRefreshLine } from "@remixicon/react";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "./components/ui/Buttons/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* Error Icon */}
        <div className="mb-8 flex size-24 items-center justify-center rounded-full bg-error-lighter">
          <RiAlertLine className="size-12 text-error-base" />
        </div>

        {/* Error Type */}
        <div className="mb-4 text-label-lg font-medium text-error-base">
          Something went wrong
        </div>

        {/* Heading */}
        <h1 className="mb-4 text-title-h3 font-semibold text-foreground">
          Unexpected error occurred
        </h1>

        {/* Description */}
        <p className="mb-8 max-w-md text-paragraph-lg text-foreground-sub">
          We apologize for the inconvenience. An unexpected error has occurred.
          Please try again or contact support if the problem persists.
        </p>

        {/* Error Details (development only) */}
        {process.env.NODE_ENV === "development" && error.message && (
          <div className="mb-8 w-full max-w-md rounded-lg border border-border bg-surface-weak p-4 text-left">
            <p className="mb-2 text-label-sm font-medium text-foreground-sub">
              Error Details:
            </p>
            <p className="font-mono text-paragraph-xs break-all text-error-base">
              {error.message}
            </p>
            {error.digest && (
              <p className="mt-2 font-mono text-paragraph-xs text-foreground-soft">
                Digest: {error.digest}
              </p>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button onClick={() => reset()}>
            <RiRefreshLine />
            Try Again
          </Button>
          <Button asChild variant="neutral">
            <Link href="/">
              <RiHome5Line />
              Back to Home
            </Link>
          </Button>
        </div>

        {/* Optional: Help text */}
        <p className="mt-8 text-paragraph-sm text-foreground-soft">
          Need help?{" "}
          <a
            href="/support"
            className="text-primary underline-offset-4 hover:underline"
          >
            Contact support
          </a>
        </p>
      </div>
    </div>
  );
}
