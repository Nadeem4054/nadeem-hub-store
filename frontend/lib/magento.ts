// Magento GraphQL client. Server par seedha Magento se, browser me /magento-graphql (rewrite) se.

const SERVER_URL = process.env.MAGENTO_URL || "http://localhost:8080";

export const STORE_NAME = process.env.NEXT_PUBLIC_STORE_NAME || "Nadeem Hub";

function endpoint() {
  return typeof window === "undefined" ? `${SERVER_URL}/graphql` : "/magento-graphql";
}

export async function gql<T = any>(
  query: string,
  variables: Record<string, any> = {}
): Promise<T | null> {
  try {
    const res = await fetch(endpoint(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    });
    const json = await res.json();
    if (json.errors?.length) {
      console.error("[magento] GraphQL error:", json.errors[0].message);
      if (!json.data) return null;
    }
    return json.data as T;
  } catch (e) {
    console.error("[magento] request failed:", (e as Error).message);
    return null;
  }
}

/* ---------- Types ---------- */

export type Money = { value: number; currency: string };

export type Product = {
  uid: string;
  name: string;
  sku: string;
  url_key: string;
  __typename: string;
  stock_status?: string;
  small_image?: { url: string; label?: string } | null;
  image?: { url: string; label?: string } | null;
  short_description?: { html: string } | null;
  description?: { html: string } | null;
  media_gallery?: { url: string; label?: string }[] | null;
  price_range: {
    minimum_price: {
      final_price: Money;
      regular_price: Money;
      discount?: { percent_off: number } | null;
    };
  };
};

export type Category = {
  uid: string;
  name: string;
  url_key: string;
  product_count?: number;
  image?: string | null;
};

/* ---------- Helpers ---------- */

export function formatPrice(m?: Money | null) {
  if (!m) return "";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: m.currency || "USD",
    }).format(m.value);
  } catch {
    return `${m.currency} ${m.value}`;
  }
}

// Magento kabhi placeholder image bhi deta hai. Usko "image nahi hai" samjho.
export function realImage(url?: string | null) {
  if (!url) return null;
  if (url.includes("/placeholder/")) return null;
  return url;
}

/* ---------- Queries ---------- */

const PRODUCT_FIELDS = `
  uid name sku url_key __typename stock_status
  small_image { url label }
  image { url label }
  short_description { html }
  price_range {
    minimum_price {
      final_price { value currency }
      regular_price { value currency }
      discount { percent_off }
    }
  }
`;

export async function getProducts(opts: {
  pageSize?: number;
  currentPage?: number;
  categoryUid?: string;
  search?: string;
  sort?: "price_asc" | "price_desc" | "newest";
} = {}) {
  const filter: Record<string, any> = {};
  if (opts.categoryUid) filter.category_uid = { eq: opts.categoryUid };

  const sort: Record<string, string> = {};
  if (opts.sort === "price_asc") sort.price = "ASC";
  if (opts.sort === "price_desc") sort.price = "DESC";
  if (opts.sort === "newest") sort.position = "DESC";

  const data = await gql<{
    products: { items: Product[]; total_count: number };
  }>(
    `query ($pageSize: Int, $currentPage: Int, $search: String, $filter: ProductAttributeFilterInput, $sort: ProductAttributeSortInput) {
      products(pageSize: $pageSize, currentPage: $currentPage, search: $search, filter: $filter, sort: $sort) {
        total_count
        items { ${PRODUCT_FIELDS} }
      }
    }`,
    {
      pageSize: opts.pageSize ?? 12,
      currentPage: opts.currentPage ?? 1,
      search: opts.search || undefined,
      filter,
      sort,
    }
  );
  return {
    items: data?.products?.items ?? [],
    total: data?.products?.total_count ?? 0,
  };
}

export async function getProduct(urlKey: string) {
  const data = await gql<{ products: { items: Product[] } }>(
    `query ($urlKey: String!) {
      products(filter: { url_key: { eq: $urlKey } }) {
        items {
          ${PRODUCT_FIELDS}
          description { html }
          media_gallery { url label }
        }
      }
    }`,
    { urlKey }
  );
  return data?.products?.items?.[0] ?? null;
}

export async function getCategories() {
  const data = await gql<{ categories: { items: Category[] } }>(
    `{
      categories(filters: { parent_id: { eq: "2" } }) {
        items { uid name url_key product_count image }
      }
    }`
  );
  return (data?.categories?.items ?? []).filter((c) => c.name);
}

/* ---------- Cart ---------- */

export type CartItem = {
  uid: string;
  quantity: number;
  product: { name: string; sku: string; url_key: string; small_image?: { url: string } | null };
  prices: { price: Money; row_total: Money };
};

export type Cart = {
  id: string;
  total_quantity: number;
  items: CartItem[];
  prices: { grand_total: Money; subtotal_excluding_tax: Money };
};

export const CART_FIELDS = `
  id total_quantity
  items {
    uid quantity
    product { name sku url_key small_image { url } }
    prices { price { value currency } row_total { value currency } }
  }
  prices {
    grand_total { value currency }
    subtotal_excluding_tax { value currency }
  }
`;
