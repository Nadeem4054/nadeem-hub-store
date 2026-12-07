import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="font-display text-7xl font-extrabold text-ultra">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold">We could not find that page</h1>
      <p className="mt-3 text-slate2">The product may have been removed or the link is wrong.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 font-semibold text-white hover:bg-ultra">
        Back to the shop
      </Link>
    </div>
  );
}
