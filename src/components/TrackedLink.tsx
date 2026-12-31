"use client";

import posthog from "posthog-js";
import type { ComponentPropsWithoutRef, MouseEvent } from "react";

type TrackedLinkProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "onClick" | "onAuxClick"
> & {
  event: string;
  properties?: Record<string, string>;
};

// An <a> that captures a PostHog event when followed, usable from server components.
export default function TrackedLink({
  event,
  properties,
  ...anchorProps
}: TrackedLinkProps) {
  const capture = () => {
    posthog.capture(event, properties);
    posthog.logger.info("tracked link followed", { ...properties, event });
  };

  return (
    <a
      {...anchorProps}
      onClick={capture}
      onAuxClick={(e: MouseEvent) => {
        // middle click opens the link in a new tab without firing onClick
        if (e.button === 1) capture();
      }}
    />
  );
}
