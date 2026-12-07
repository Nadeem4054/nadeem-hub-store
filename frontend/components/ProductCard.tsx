import Link from "next/link";
import { Product, formatPrice, realImage } from "@/lib/magento";

const TINTS = ["bg-sky", "bg-blush", "bg-sun/60", "bg-mist"];

export default function ProductCard({ p, index = 0 }: { p: Product; index?: number }) {
  const img = realImage(p.small_image?.url || p.image?.url);
  const price = p.price_range.minimum_price;
  const off = price.discount?.percent_off ?? 0;
  const soldOut = p.stock_status === "OUT_OF_STOCK";

  return (
    <Link href={`/product/${p.url_key}`} className="group block">
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] ${TINTS[index % TINTS.length]} transition duration-500 group-hover:shadow-lift`}
      >
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={p.small_image?.label || p.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center font-display text-7xl font-bold text-ink/10">
            {p.name.charAt(0)}
          </div>
        )}
        {off > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
            -{Math.round(off)}%
          </span>
        )}
        {soldOut && (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink">
            Sold out
          </span>
        )}
        <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lift transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <h3 className="font-display text-lg font-semibold leading-snug">{p.name}</h3>
        <div className="shrink-0 text-right">
          <p className="font-semibold">{formatPrice(price.final_price)}</p>
          {off > 0 && (
            <p className="text-sm text-slate2 line-through">{formatPrice(price.regular_price)}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
