"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function Header({ storeName }: { storeName: string }) {
  const { cart } = useCart();
  const count = cart?.total_quantity ?? 0;

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/70 bg-white/70 px-5 py-3 shadow-lift backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-ultra text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 5l8 15 8-15" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {storeName}
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate2 md:flex">
          <Link className="transition hover:text-ink" href="/shop">Shop</Link>
          <Link className="transition hover:text-ink" href="/shop?sort=newest">New in</Link>
          <Link className="transition hover:text-ink" href="/#why">Why us</Link>
        </nav>

        <div className="flex items-center gap-2">
          <form action="/shop" className="hidden items-center sm:flex">
            <input
              name="q"
              placeholder="Search products"
              aria-label="Search products"
              className="w-44 rounded-full bg-mist px-4 py-2 text-sm outline-none ring-ultra/30 transition placeholder:text-slate2/70 focus:ring-2"
            />
          </form>
          <Link
            href="/cart"
            aria-label={`Cart, ${count} items`}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition hover:bg-ultra"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 8h14l-1.2 11H6.2L5 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M9 8V6a3 3 0 016 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-sun px-1 text-[11px] font-bold text-ink">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
