"use client";

import posthog from "posthog-js";
import NextError from "next/error";
import { useEffect } from "react";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    // posthog-js is only initialized when its env vars are set
    if (posthog.__loaded) {
      posthog.captureException(error);
    }
  }, [error]);

  return (
    // global-error replaces the root layout, so it needs its own html and body
    <html lang="en">
      <body>
        {/* statusCode 0 renders Next.js's generic error message */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
