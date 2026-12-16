import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-2" lang="bn">পেজটি পাওয়া যায়নি</p>
      <p className="text-muted" lang="en">Page not found</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-brand px-4 py-2 font-semibold text-white">Home · হোম</Link>
    </div>
  );
}
