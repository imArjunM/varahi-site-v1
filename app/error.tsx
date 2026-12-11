"use client";

import Link from "next/link";

/** Friendly fallback if the site can't load. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="setup-notice">
      <p className="kicker">We’ll be right back</p>
      <h1>
        Our flowers are
        <br />
        <em>being arranged.</em>
      </h1>
      <p>Something went wrong loading this page. Please try again in a moment.</p>
      <div className="setup-actions">
        <button className="button button-burgundy" onClick={reset}>
          Try again
        </button>
        <Link className="text-link" href="/">
          Return home
        </Link>
      </div>
    </div>
  );
}
