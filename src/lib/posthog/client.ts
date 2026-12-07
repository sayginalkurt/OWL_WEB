"use client";

import posthog from "posthog-js";

let initialized = false;

export function analyticsStarted() {
  return initialized;
}

export function initPostHog() {
  if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_POSTHOG_KEY) {
    return posthog;
  }

  if (!initialized) {
    posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://app.posthog.com",
      capture_pageview: true,
      capture_pageleave: true,
    });
    initialized = true;
    return posthog;
  }

  if (posthog.has_opted_out_capturing()) {
    posthog.opt_in_capturing();
  }

  return posthog;
}
