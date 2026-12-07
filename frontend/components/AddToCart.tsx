"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function AddToCart({
  sku,
  type,
  soldOut,
}: {
  sku: string;
  type: string;
  soldOut: boolean;
}) {
  const { add, busy, error } = useCart();
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(false);

  if (soldOut) {
    return (
      <button disabled className="w-full cursor-not-allowed rounded-full bg-ink/10 px-8 py-4 font-semibold text-ink/40">
        Sold out
      </button>
    );
  }

  if (type !== "SimpleProduct") {
    return (
      <p className="rounded-2xl bg-sun/40 p-4 text-sm">
        This product has options (size, colour and so on). Option picking is coming in the next version of the store.
      </p>
    );
  }

  async function onAdd() {
    setDone(false);
    const ok = await add(sku, qty);
    setDone(ok);
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <div className="flex items-center rounded-full bg-mist">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-14 w-12 text-xl transition hover:text-ultra"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => q + 1)}
            className="h-14 w-12 text-xl transition hover:text-ultra"
          >
            +
          </button>
        </div>
        <button
          onClick={onAdd}
          disabled={busy}
          className="flex-1 rounded-full bg-ultra px-8 py-4 font-semibold text-white transition hover:bg-ultradark disabled:opacity-60"
        >
          {busy ? "Adding…" : "Add to cart"}
        </button>
      </div>
      {done && (
        <p className="text-sm font-medium text-ultra">
          Added to cart.{" "}
          <Link href="/cart" className="underline underline-offset-4">
            View cart
          </Link>
        </p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
