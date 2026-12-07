import Link from "next/link";

export default function Footer({ storeName }: { storeName: string }) {
  return (
    <footer className="mt-28 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-bold">{storeName}</p>
          <p className="mt-3 max-w-sm text-white/60">
            Carefully picked products, fair prices and delivery that shows up when it says it will.
          </p>
        </div>
        <div>
          <p className="mb-4 font-semibold">Shop</p>
          <ul className="space-y-2 text-white/60">
            <li><Link className="hover:text-white" href="/shop">All products</Link></li>
            <li><Link className="hover:text-white" href="/shop?sort=newest">New in</Link></li>
            <li><Link className="hover:text-white" href="/cart">Your cart</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 font-semibold">Help</p>
          <ul className="space-y-2 text-white/60">
            <li>Delivery in 2 to 4 days</li>
            <li>30-day returns</li>
            <li>support@example.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/40">
        © {new Date().getFullYear()} {storeName}. All rights reserved.
      </div>
    </footer>
  );
}
