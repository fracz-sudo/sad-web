"use client";

import { useEffect } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
    const {
        items,
        isOpen,
        totalPrice,
        itemCount,
        closeCart,
        removeItem,
        updateQuantity,
    } = useCart();

    // Prevent body scroll when drawer is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Close on Escape key
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) closeCart();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [isOpen, closeCart]);

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 z-[60] bg-plum-950/40 backdrop-blur-sm transition-opacity duration-500 ${isOpen
                    ? "pointer-events-auto opacity-100"
                    : "pointer-events-none opacity-0"
                    }`}
                style={{ transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)" }}
                onClick={closeCart}
                aria-hidden="true"
            />

            {/* Drawer Panel */}
            <aside
                className={`fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-500 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                style={{ transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)" }}
                role="dialog"
                aria-label="Nákupní košík"
                aria-modal="true"
            >
                {/* ─── Header ─── */}
                <div className="flex items-center justify-between border-b border-plum-100 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="h-5 w-5 text-plum-600" />
                        <h2 className="font-serif text-xl font-bold text-plum-950">
                            Košík
                        </h2>
                        {itemCount > 0 && (
                            <span className="rounded-full bg-plum-100 px-2.5 py-0.5 text-xs font-semibold text-plum-600">
                                {itemCount}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={closeCart}
                        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-plum-400 transition-colors hover:bg-plum-50 hover:text-plum-700"
                        aria-label="Zavřít košík"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* ─── Items List ─── */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {items.length === 0 ? (
                        /* Empty State */
                        <div className="flex h-full flex-col items-center justify-center text-center">
                            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-plum-50">
                                <ShoppingBag className="h-8 w-8 text-plum-300" />
                            </div>
                            <p className="font-serif text-lg font-semibold text-plum-800">
                                Košík je zatím prázdný
                            </p>
                            <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-plum-400">
                                Náš sad je plný dobrot – přidejte si něco do košíku&nbsp;🍑
                            </p>
                            <button
                                onClick={closeCart}
                                className="mt-6 inline-flex min-h-[48px] items-center rounded-xl bg-plum-100 px-6 py-3 text-sm font-semibold text-plum-700 transition-colors hover:bg-plum-200"
                            >
                                Prohlédnout produkty
                            </button>
                        </div>
                    ) : (
                        <ul className="flex flex-col gap-4">
                            {items.map((item) => (
                                <li
                                    key={item.variantId}
                                    className="flex gap-4 rounded-xl border border-plum-50 bg-plum-50/30 p-4 transition-all duration-300"
                                >
                                    {/* Item Info */}
                                    <div className="flex-1">
                                        <h3 className="font-serif text-sm font-semibold text-plum-950">
                                            {item.productName}
                                        </h3>
                                        <p className="mt-0.5 text-xs text-plum-400">
                                            {item.size}
                                        </p>
                                        <p className="mt-1 text-sm font-bold tabular-nums text-plum-800">
                                            {item.price}&nbsp;Kč
                                        </p>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex flex-col items-end justify-between">
                                        <button
                                            onClick={() => removeItem(item.variantId)}
                                            className="flex h-8 w-8 items-center justify-center rounded-lg text-plum-300 transition-colors hover:bg-strawberry-50 hover:text-strawberry-500"
                                            aria-label={`Odebrat ${item.productName}`}
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>

                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.variantId, item.quantity - 1)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-plum-100 text-plum-600 transition-colors hover:bg-plum-200"
                                                aria-label="Snížit množství"
                                            >
                                                <Minus className="h-3.5 w-3.5" />
                                            </button>
                                            <span className="w-8 text-center text-sm font-bold tabular-nums text-plum-950">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.variantId, item.quantity + 1)
                                                }
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-plum-100 text-plum-600 transition-colors hover:bg-plum-200"
                                                aria-label="Zvýšit množství"
                                            >
                                                <Plus className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* ─── Sticky Footer ─── */}
                {items.length > 0 && (
                    <div className="border-t border-plum-100 bg-white px-6 py-5">
                        {/* Subtotal */}
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm text-plum-500">Celkem</span>
                            <span className="text-2xl font-bold tabular-nums text-plum-950">
                                {totalPrice}&nbsp;Kč
                            </span>
                        </div>

                        {/* Trust message */}
                        <p className="mb-4 text-center text-xs leading-relaxed text-plum-400">
                            Po odeslání objednávky obdržíte QR kód pro platbu převodem.
                        </p>

                        {/* Checkout CTA */}
                        <a
                            href="/checkout"
                            onClick={closeCart}
                            className="flex min-h-[52px] w-full items-center justify-center rounded-xl bg-plum-700 px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:bg-plum-600 hover:shadow-xl active:scale-[0.97]"
                            style={{
                                transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                                boxShadow:
                                    "0 4px 20px oklch(0.45 0.20 305 / 0.3), 0 1px 3px oklch(0.18 0.08 305 / 0.1)",
                            }}
                        >
                            Pokračovat k objednávce
                        </a>
                    </div>
                )}
            </aside>
        </>
    );
}
