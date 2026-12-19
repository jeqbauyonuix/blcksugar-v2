"use client";

import Image from "next/image";
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { menu } from "@/data/menu";

const products = Object.values(menu).flat();
const key = "blck-sugar-cart";
type Quantities = Record<string, number>;

const Cart = createContext<{
  quantities: Quantities;
  count: number;
  update: (name: string, quantity: number) => void;
  open: () => void;
}>(null!);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [quantities, setQuantities] = useState<Quantities>({});
  const [copy, setCopy] = useState<"ready" | "copied" | "manual">("ready");

  useEffect(() => {
    function restore() {
      setCopy("ready");
      try {
        const saved = JSON.parse(localStorage.getItem(key) ?? "{}");
        const next: Quantities = {};
        for (const { name } of products) {
          const value = saved?.[name];
          if (Number.isInteger(value) && value > 0 && value <= 99)
            next[name] = value;
        }
        setQuantities(next);
      } catch {
        // Keep the cart usable when storage is blocked or invalid.
      }
    }
    restore();
    window.addEventListener("pageshow", restore);
    window.addEventListener("storage", restore);
    return () => {
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("storage", restore);
    };
  }, []);

  function update(name: string, quantity: number) {
    const next = { ...quantities, [name]: quantity };
    if (!quantity) delete next[name];
    setQuantities(next);
    setCopy("ready");
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }

  const items = products.filter(({ name }) => quantities[name]);
  const count = items.reduce((sum, { name }) => sum + quantities[name], 0);
  const summary = [
    "Hi BLCK SUGAR! Could you confirm the price and availability of these items?",
    ...items.map(({ name }) => `${quantities[name]} × ${name}`),
  ].join("\n");

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopy("copied");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <Cart.Provider
      value={{
        quantities,
        count,
        update,
        open: () => dialog.current?.showModal(),
      }}
    >
      {children}
      <dialog
        ref={dialog}
        className="cart"
        aria-labelledby="cart-title"
        onClose={() => setCopy("ready")}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="p-5 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <h2 id="cart-title">Your cart.</h2>
            <button
              aria-label="Close cart"
              className="grid size-11 place-items-center rounded-full bg-cream"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          {count ? (
            <>
              <p className="mt-2 mb-4" role="status">
                {count} {count === 1 ? "item" : "items"}
              </p>
              <ul className="divide-y divide-beige border-y border-beige">
                {items.map(({ name, image }) => (
                  <li key={name} className="flex items-center gap-3 py-4">
                    <Image
                      src={`/images/menu/${image}.webp`}
                      alt=""
                      width={96}
                      height={96}
                      className="size-16 rounded-2xl bg-cream object-contain mix-blend-multiply sm:size-22"
                    />
                    <div className="flex-1">
                      <h3 className="mb-2 text-lg">{name}</h3>
                      <ProductControl name={name} />
                    </div>
                    <button
                      className="grid size-11 place-items-center rounded-full hover:bg-cream"
                      aria-label={`Remove ${name}`}
                      onClick={() => update(name, 0)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </li>
                ))}
              </ul>
              <p className="my-5 text-copy">
                Copy your order and paste it into a Facebook message to confirm
                prices and availability with us.
              </p>
              {copy === "manual" && (
                <textarea
                  readOnly
                  aria-label="Order to copy"
                  className="w-full rounded-xl bg-cream p-3"
                  rows={5}
                  onFocus={(e) => e.target.select()}
                  value={summary}
                />
              )}
              <button
                className="button button-light w-full"
                onClick={copyOrder}
                aria-live="polite"
              >
                {copy === "copied" ? (
                  <>
                    Order copied <Check />
                  </>
                ) : (
                  <>
                    Copy order <Copy />
                  </>
                )}
              </button>
              <a
                className="button mt-3 w-full"
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message us <MessageCircle />
              </a>
              <button
                className="mt-2 min-h-11 w-full font-semibold underline underline-offset-4"
                onClick={() => dialog.current?.close()}
              >
                Continue browsing
              </button>
            </>
          ) : (
            <div className="mt-8 text-center">
              <ShoppingBag className="mx-auto mb-4" size={40} />
              <p className="mb-6">Your cart is empty.</p>
              <a
                className="button w-full"
                href="/menu"
                onClick={() => dialog.current?.close()}
              >
                Explore menu
              </a>
            </div>
          )}
        </div>
      </dialog>
    </Cart.Provider>
  );
}

export function CartButton({ withLabel = false }: { withLabel?: boolean }) {
  const { count, open } = useContext(Cart);
  if (withLabel && !count) return null;
  return (
    <button
      className={withLabel ? "button view-cart" : "cart-toggle"}
      aria-label={`View cart, ${count} ${count === 1 ? "item" : "items"}`}
      aria-haspopup="dialog"
      onClick={open}
    >
      <ShoppingBag size={20} />
      {withLabel && "View cart"}
      {count > 0 && <span>{count}</span>}
    </button>
  );
}

export function ProductControl({ name }: { name: string }) {
  const { quantities, update } = useContext(Cart);
  const quantity = quantities[name] ?? 0;
  if (!quantity)
    return (
      <button
        className="button add-item"
        aria-label={`Add ${name} to cart`}
        onClick={() => update(name, 1)}
      >
        <Plus /> Add to cart
      </button>
    );
  return (
    <div className="quantity inline-flex items-center rounded-full bg-coal text-white">
      <button
        aria-label={`Decrease ${name} quantity`}
        onClick={() => update(name, quantity - 1)}
      >
        <Minus size={16} />
      </button>
      <output className="w-7 text-center font-semibold">{quantity}</output>
      <button
        aria-label={`Increase ${name} quantity`}
        disabled={quantity >= 99}
        onClick={() => update(name, quantity + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
