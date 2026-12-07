"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CART_FIELDS, Cart, gql } from "@/lib/magento";

type CartCtx = {
  cart: Cart | null;
  busy: boolean;
  error: string | null;
  add: (sku: string, qty?: number) => Promise<boolean>;
  setQty: (uid: string, qty: number) => Promise<void>;
  remove: (uid: string) => Promise<void>;
};

const Ctx = createContext<CartCtx>({
  cart: null,
  busy: false,
  error: null,
  add: async () => false,
  setQty: async () => {},
  remove: async () => {},
});

export const useCart = () => useContext(Ctx);

const KEY = "magento_cart_id";

function readId() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
function saveId(id: string) {
  try {
    localStorage.setItem(KEY, id);
  } catch {}
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCart = useCallback(async (id: string) => {
    const data = await gql<{ cart: Cart }>(
      `query ($id: String!) { cart(cart_id: $id) { ${CART_FIELDS} } }`,
      { id }
    );
    if (data?.cart) {
      setCart(data.cart);
      return true;
    }
    return false;
  }, []);

  const ensureCartId = useCallback(async () => {
    let id = readId();
    if (id) return id;
    const data = await gql<{ createEmptyCart: string }>(`mutation { createEmptyCart }`);
    id = data?.createEmptyCart ?? null;
    if (id) saveId(id);
    return id;
  }, []);

  useEffect(() => {
    const id = readId();
    if (!id) return;
    loadCart(id).then((ok) => {
      if (!ok) {
        try {
          localStorage.removeItem(KEY);
        } catch {}
      }
    });
  }, [loadCart]);

  const add = useCallback(
    async (sku: string, qty = 1) => {
      setBusy(true);
      setError(null);
      try {
        const id = await ensureCartId();
        if (!id) {
          setError("Cart is not available right now. Please try again.");
          return false;
        }
        const data = await gql<{
          addProductsToCart: { cart: Cart; user_errors: { message: string }[] };
        }>(
          `mutation ($id: String!, $items: [CartItemInput!]!) {
            addProductsToCart(cartId: $id, cartItems: $items) {
              cart { ${CART_FIELDS} }
              user_errors { message }
            }
          }`,
          { id, items: [{ sku, quantity: qty }] }
        );
        const res = data?.addProductsToCart;
        if (res?.cart) setCart(res.cart);
        if (res?.user_errors?.length) {
          setError(res.user_errors[0].message);
          return false;
        }
        return !!res?.cart;
      } finally {
        setBusy(false);
      }
    },
    [ensureCartId]
  );

  const setQty = useCallback(async (uid: string, qty: number) => {
    const id = readId();
    if (!id) return;
    setBusy(true);
    try {
      const data = await gql<{ updateCartItems: { cart: Cart } }>(
        `mutation ($input: UpdateCartItemsInput) {
          updateCartItems(input: $input) { cart { ${CART_FIELDS} } }
        }`,
        { input: { cart_id: id, cart_items: [{ cart_item_uid: uid, quantity: qty }] } }
      );
      if (data?.updateCartItems?.cart) setCart(data.updateCartItems.cart);
    } finally {
      setBusy(false);
    }
  }, []);

  const remove = useCallback(async (uid: string) => {
    const id = readId();
    if (!id) return;
    setBusy(true);
    try {
      const data = await gql<{ removeItemFromCart: { cart: Cart } }>(
        `mutation ($input: RemoveItemFromCartInput) {
          removeItemFromCart(input: $input) { cart { ${CART_FIELDS} } }
        }`,
        { input: { cart_id: id, cart_item_uid: uid } }
      );
      if (data?.removeItemFromCart?.cart) setCart(data.removeItemFromCart.cart);
    } finally {
      setBusy(false);
    }
  }, []);

  return <Ctx.Provider value={{ cart, busy, error, add, setQty, remove }}>{children}</Ctx.Provider>;
}
