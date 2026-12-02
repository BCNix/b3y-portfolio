import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>This page doesn&apos;t exist or has moved.</p>
      <p>
        <Link href="/">Go back home</Link>
      </p>
    </main>
  );
}
