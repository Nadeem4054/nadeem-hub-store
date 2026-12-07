import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import { formatPrice, getProduct, realImage } from "@/lib/magento";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: { urlKey: string } }) {
  const p = await getProduct(params.urlKey);
  if (!p) notFound();

  const gallery = (p.media_gallery ?? []).map((m) => realImage(m.url)).filter(Boolean) as string[];
  const main = gallery[0] || realImage(p.image?.url);
  const price = p.price_range.minimum_price;
  const off = price.discount?.percent_off ?? 0;
  const desc = p.description?.html || p.short_description?.html;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-8 pt-10">
      <Link href="/shop" className="text-sm font-medium text-slate2 transition hover:text-ink">
        ← Back to shop
      </Link>

      <div className="mt-8 grid gap-12 md:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-[2.5rem] bg-sky">
            {main ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={main} alt={p.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center font-display text-9xl font-bold text-ink/10">
                {p.name.charAt(0)}
              </div>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 grid grid-cols-4 gap-3">
              {gallery.slice(0, 4).map((src, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-2xl bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:pt-6">
          <p className="text-sm text-slate2">SKU {p.sku}</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            {p.name}
          </h1>

          <div className="mt-6 flex items-baseline gap-3">
            <p className="font-display text-3xl font-bold">{formatPrice(price.final_price)}</p>
            {off > 0 && (
              <>
                <p className="text-lg text-slate2 line-through">{formatPrice(price.regular_price)}</p>
                <span className="rounded-full bg-sun px-3 py-1 text-sm font-semibold">
                  Save {Math.round(off)}%
                </span>
              </>
            )}
          </div>

          <div className="mt-8">
            <AddToCart sku={p.sku} type={p.__typename} soldOut={p.stock_status === "OUT_OF_STOCK"} />
          </div>

          <ul className="mt-8 space-y-2 text-sm text-slate2">
            <li>Delivered in 2 to 4 days</li>
            <li>30-day easy returns</li>
          </ul>

          {desc && (
            <div className="mt-10 border-t border-ink/10 pt-8">
              <h2 className="mb-4 font-display text-xl font-bold">About this product</h2>
              <div className="prose-product" dangerouslySetInnerHTML={{ __html: desc }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
