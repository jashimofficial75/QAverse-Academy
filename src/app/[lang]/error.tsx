"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold" lang="bn">কিছু একটা সমস্যা হয়েছে</h1>
      <p className="text-muted" lang="en">Something went wrong while loading this page.</p>
      <button onClick={reset} className="mt-6 rounded-lg bg-brand px-4 py-2 font-semibold text-white">
        আবার চেষ্টা করুন · Try again
      </button>
    </div>
  );
}
