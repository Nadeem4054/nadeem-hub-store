"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice, realImage } from "@/lib/magento";

export default function CartPage() {
  const { cart, busy, setQty, remove } = useCart();
  const items = cart?.items ?? [];

  return (
    <div className="mx-auto max-w-6xl px-6 pb-8 pt-14">
      <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-6xl">Your cart</h1>

      {!items.length ? (
        <div className="mt-12 rounded-[2rem] bg-white p-12 text-center">
          <p className="font-display text-2xl font-bold">Your cart is empty</p>
          <p className="mx-auto mt-2 max-w-sm text-slate2">Add something you like and it will show up here.</p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 font-semibold text-white hover:bg-ultra">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <ul className={`space-y-4 transition ${busy ? "opacity-60" : ""}`}>
            {items.map((it) => {
              const img = realImage(it.product.small_image?.url);
              return (
                <li key={it.uid} className="flex gap-5 rounded-[2rem] bg-white p-4">
                  <Link
                    href={`/product/${it.product.url_key}`}
                    className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-sky"
                  >
                    {img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div className="flex justify-between gap-4">
                      <Link href={`/product/${it.product.url_key}`} className="font-display text-lg font-semibold hover:text-ultra">
                        {it.product.name}
                      </Link>
                      <p className="font-semibold">{formatPrice(it.prices.row_total)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full bg-mist">
                        <button
                          aria-label="Decrease quantity"
                          disabled={busy || it.quantity <= 1}
                          onClick={() => setQty(it.uid, it.quantity - 1)}
                          className="h-10 w-10 text-lg transition hover:text-ultra disabled:opacity-30"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{it.quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          disabled={busy}
                          onClick={() => setQty(it.uid, it.quantity + 1)}
                          className="h-10 w-10 text-lg transition hover:text-ultra"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(it.uid)}
                        disabled={busy}
                        className="text-sm font-medium text-slate2 underline underline-offset-4 transition hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit rounded-[2rem] bg-ink p-8 text-white">
            <h2 className="font-display text-2xl font-bold">Order summary</h2>
            <dl className="mt-6 space-y-3 text-white/70">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{formatPrice(cart?.prices.subtotal_excluding_tax)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Delivery</dt>
                <dd>Calculated at checkout</dd>
              </div>
            </dl>
            <div className="mt-6 flex justify-between border-t border-white/15 pt-6 font-display text-2xl font-bold">
              <span>Total</span>
              <span>{formatPrice(cart?.prices.grand_total)}</span>
            </div>
            <button
              disabled
              className="mt-8 w-full cursor-not-allowed rounded-full bg-white/15 px-6 py-4 font-semibold text-white/60"
            >
              Checkout is coming soon
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
