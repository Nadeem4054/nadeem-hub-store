import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getCategories, getProducts, realImage } from "@/lib/magento";

export const dynamic = "force-dynamic";

const PROMISES = [
  "Free delivery over $50",
  "30-day easy returns",
  "Secure checkout",
  "Real people answer support",
  "Delivered in 2 to 4 days",
];

const WHY = [
  {
    title: "Picked, not piled up",
    text: "A small range we would actually use ourselves. Fewer products, better ones.",
  },
  {
    title: "Fair price, always",
    text: "No fake discounts. The price you see is the price you pay, delivery included over $50.",
  },
  {
    title: "Easy when it goes wrong",
    text: "Changed your mind? Send it back within 30 days and we refund you.",
  },
];

const CAT_STYLES = [
  "bg-ultra text-white md:col-span-2 md:row-span-2 min-h-[22rem]",
  "bg-sun text-ink min-h-[10.5rem]",
  "bg-blush text-ink min-h-[10.5rem]",
  "bg-sky text-ink min-h-[10.5rem] md:col-span-2",
];

const FALLBACK_CATS = ["New arrivals", "Best sellers", "Gifts", "Sale"];

export default async function Home() {
  const [{ items: featured }, categories] = await Promise.all([
    getProducts({ pageSize: 8, sort: "newest" }),
    getCategories(),
  ]);

  const heroImgs = featured
    .map((p) => realImage(p.small_image?.url || p.image?.url))
    .filter(Boolean) as string[];

  const cats = categories.length
    ? categories.slice(0, 4).map((c) => ({ name: c.name, href: `/shop?category=${encodeURIComponent(c.uid)}`, count: c.product_count }))
    : FALLBACK_CATS.map((n) => ({ name: n, href: "/shop", count: undefined }));

  return (
    <>
      {/* HERO */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-16 md:grid-cols-[1.15fr_1fr] md:pt-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm">
            <span className="h-2 w-2 rounded-full bg-ultra" />
            New season, new things
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
            Good things,
            <br />
            found for you.
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-slate2">
            Hand-picked products at fair prices, delivered to your door in 2 to 4 days.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-ink px-8 py-4 font-semibold text-white transition hover:bg-ultra"
            >
              Shop now
            </Link>
            <Link
              href="/shop?sort=newest"
              className="rounded-full bg-white px-8 py-4 font-semibold transition hover:shadow-lift"
            >
              See what is new
            </Link>
          </div>
        </div>

        {/* Collage */}
        <div className="relative mx-auto h-[26rem] w-full max-w-md md:h-[32rem]" aria-hidden>
          <div className="absolute right-0 top-0 h-[78%] w-[68%] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-ultra shadow-lift">
            {heroImgs[0] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={heroImgs[0]} alt="" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="absolute bottom-0 left-0 h-[52%] w-[52%] overflow-hidden rounded-[2rem] bg-sun shadow-lift">
            {heroImgs[1] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={heroImgs[1]} alt="" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="absolute left-[8%] top-[10%] h-24 w-24 rounded-full bg-blush shadow-lift" />
          <div
            className="absolute bottom-[14%] right-[4%] animate-drift rounded-2xl bg-white px-5 py-4 shadow-lift"
            style={{ ["--r" as string]: "-4deg" }}
          >
            <p className="text-xs text-slate2">Delivery</p>
            <p className="font-display text-xl font-bold">2 to 4 days</p>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden border-y border-ink/10 bg-white py-5" aria-label="Our promises">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-xl font-semibold">
          {[...PROMISES, ...PROMISES, ...PROMISES, ...PROMISES].map((t, i) => (
            <span key={i} className="flex items-center gap-12">
              {t}
              <span className="h-2 w-2 rounded-full bg-ultra" />
            </span>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Browse by category</h2>
          <Link href="/shop" className="hidden font-semibold underline underline-offset-4 hover:text-ultra sm:block">
            All products
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {cats.map((c, i) => (
            <Link
              key={c.name + i}
              href={c.href}
              className={`group flex flex-col justify-between rounded-[2rem] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-lift ${CAT_STYLES[i % CAT_STYLES.length]}`}
            >
              <span className="text-sm opacity-70">
                {c.count !== undefined ? `${c.count} products` : "Explore"}
              </span>
              <span className="font-display text-3xl font-bold leading-tight md:text-4xl">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-6 pt-28">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Fresh in the store</h2>
          <Link href="/shop?sort=newest" className="hidden font-semibold underline underline-offset-4 hover:text-ultra sm:block">
            See all
          </Link>
        </div>

        {featured.length ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.uid} p={p} index={i} />
            ))}
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i}>
                  <div className="grid aspect-[4/5] place-items-center rounded-[2rem] border-2 border-dashed border-ink/15 bg-white/50 font-display text-lg font-semibold text-ink/30">
                    Coming soon
                  </div>
                  <div className="mt-4 h-4 w-2/3 rounded-full bg-ink/10" />
                  <div className="mt-2 h-3 w-1/3 rounded-full bg-ink/5" />
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-slate2">
              The first products are on their way. Check back soon.
            </p>
          </div>
        )}
      </section>

      {/* WHY */}
      <section id="why" className="mx-auto max-w-6xl scroll-mt-28 px-6 pt-28">
        <div className="rounded-[2.5rem] bg-ink p-8 text-white md:p-14">
          <h2 className="max-w-lg font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Shopping that stays out of your way
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {WHY.map((w) => (
              <div key={w.title}>
                <h3 className="font-display text-2xl font-semibold">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pt-28">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ultra px-8 py-16 text-center text-white md:py-24">
          <div className="absolute -left-10 -top-10 h-44 w-44 rounded-full bg-sun/90" aria-hidden />
          <div className="absolute -bottom-12 -right-8 h-52 w-52 rounded-full bg-blush/90" aria-hidden />
          <h2 className="relative mx-auto max-w-xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Ready when you are
          </h2>
          <Link
            href="/shop"
            className="relative mt-9 inline-block rounded-full bg-white px-9 py-4 font-semibold text-ink transition hover:bg-ink hover:text-white"
          >
            Start shopping
          </Link>
        </div>
      </section>
    </>
  );
}
