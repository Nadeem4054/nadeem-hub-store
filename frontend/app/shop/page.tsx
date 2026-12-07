import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/magento";

export const dynamic = "force-dynamic";

type SP = { q?: string; category?: string; sort?: string; page?: string };

const SORTS = [
  { key: "", label: "Featured" },
  { key: "newest", label: "Newest" },
  { key: "price_asc", label: "Price: low to high" },
  { key: "price_desc", label: "Price: high to low" },
];

function href(sp: SP, patch: Partial<SP>) {
  const merged: Record<string, string | undefined> = { ...sp, ...patch };
  const qs = new URLSearchParams();
  Object.entries(merged).forEach(([k, v]) => {
    if (v) qs.set(k, v);
  });
  const s = qs.toString();
  return s ? `/shop?${s}` : "/shop";
}

export default async function Shop({ searchParams }: { searchParams: SP }) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const PAGE_SIZE = 12;

  const [{ items, total }, categories] = await Promise.all([
    getProducts({
      pageSize: PAGE_SIZE,
      currentPage: page,
      categoryUid: searchParams.category,
      search: searchParams.q,
      sort: (searchParams.sort as any) || undefined,
    }),
    getCategories(),
  ]);

  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const chip = "rounded-full px-5 py-2.5 text-sm font-medium transition";

  return (
    <div className="mx-auto max-w-6xl px-6 pb-8 pt-14">
      <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-6xl">
        {searchParams.q ? `Results for "${searchParams.q}"` : "All products"}
      </h1>
      <p className="mt-3 text-slate2">{total} {total === 1 ? "product" : "products"}</p>

      <div className="mt-10 flex flex-wrap items-center gap-2">
        <Link
          href={href(searchParams, { category: undefined, page: undefined })}
          className={`${chip} ${!searchParams.category ? "bg-ink text-white" : "bg-white hover:bg-ink/5"}`}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.uid}
            href={href(searchParams, { category: c.uid, page: undefined })}
            className={`${chip} ${searchParams.category === c.uid ? "bg-ink text-white" : "bg-white hover:bg-ink/5"}`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <span className="mr-1 text-slate2">Sort</span>
        {SORTS.map((s) => (
          <Link
            key={s.key}
            href={href(searchParams, { sort: s.key || undefined, page: undefined })}
            className={`rounded-full px-4 py-1.5 transition ${
              (searchParams.sort || "") === s.key ? "bg-ultra text-white" : "hover:bg-white"
            }`}
          >
            {s.label}
          </Link>
        ))}
      </div>

      {items.length ? (
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.uid} p={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-16 rounded-[2rem] bg-white p-12 text-center">
          <p className="font-display text-2xl font-bold">Nothing here yet</p>
          <p className="mx-auto mt-2 max-w-sm text-slate2">
            No products match this view. Try another category or clear your search.
          </p>
          <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 font-semibold text-white hover:bg-ultra">
            Show all products
          </Link>
        </div>
      )}

      {pages > 1 && (
        <nav className="mt-14 flex justify-center gap-2" aria-label="Pages">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={href(searchParams, { page: n === 1 ? undefined : String(n) })}
              className={`grid h-11 w-11 place-items-center rounded-full text-sm font-semibold ${
                n === page ? "bg-ink text-white" : "bg-white hover:bg-ink/5"
              }`}
            >
              {n}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
