"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="not-found-page">
      <div className="container not-found-card">
        <p className="kicker">Something interrupted the cut</p>
        <h1>We couldn’t load this section.</h1>
        <p>Please try again. If the problem continues, return to the homepage.</p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={() => reset()}>Try again</button>
          <Link className="button button-quiet" href="/">Return home</Link>
        </div>
      </div>
    </main>
  );
}
