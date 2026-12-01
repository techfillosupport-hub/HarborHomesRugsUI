import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#faf8f5] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-serif text-[#24211e] mb-4">404</h1>
      <h2 className="text-xl font-serif text-[#996535] mb-2">Page Not Found</h2>
      <p className="text-xs text-stone-600 max-w-sm mb-6">
        The rug or collection you are looking for may have been moved or is currently being crafted on our looms.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-[#996535] text-white text-xs uppercase tracking-widest font-medium rounded hover:bg-[#b07742] transition"
      >
        Return to Home
      </Link>
    </div>
  );
}

