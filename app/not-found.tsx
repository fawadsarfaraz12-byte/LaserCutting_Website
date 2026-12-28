import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container not-found-card">
        <p className="kicker">404 · Cut path not found</p>
        <h1>This page is outside the current drawing.</h1>
        <p>Let’s take you back to the Zafar Laser Cutting workshop.</p>
        <Link className="button button-primary" href="/">Return home</Link>
      </div>
    </main>
  );
}
