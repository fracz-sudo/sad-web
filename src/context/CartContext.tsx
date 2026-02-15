"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";

/* ─── Types ─── */

export interface CartItem {
    variantId: string;
    productId: string;
    productName: string;
    size: string;
    price: number;
    quantity: number;
}

interface CartContextValue {
    items: CartItem[];
    isOpen: boolean;
    /** Total number of items in cart */
    itemCount: number;
    /** Total price in CZK */
    totalPrice: number;
    /** Most recently added item (for toast feedback) */
    lastAdded: CartItem | null;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;
    addItem: (item: Omit<CartItem, "quantity">) => void;
    removeItem: (variantId: string) => void;
    updateQuantity: (variantId: string, quantity: number) => void;
    clearCart: () => void;
    clearLastAdded: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/* ─── Provider ─── */

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [lastAdded, setLastAdded] = useState<CartItem | null>(null);

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const openCart = useCallback(() => setIsOpen(true), []);
    const closeCart = useCallback(() => setIsOpen(false), []);
    const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

    const addItem = useCallback(
        (newItem: Omit<CartItem, "quantity">) => {
            setItems((prev) => {
                const existing = prev.find((i) => i.variantId === newItem.variantId);
                if (existing) {
                    return prev.map((i) =>
                        i.variantId === newItem.variantId
                            ? { ...i, quantity: i.quantity + 1 }
                            : i
                    );
                }
                return [...prev, { ...newItem, quantity: 1 }];
            });
            // Track last added for toast
            setLastAdded({ ...newItem, quantity: 1 });
        },
        []
    );

    const removeItem = useCallback((variantId: string) => {
        setItems((prev) => prev.filter((i) => i.variantId !== variantId));
    }, []);

    const updateQuantity = useCallback((variantId: string, quantity: number) => {
        if (quantity <= 0) {
            setItems((prev) => prev.filter((i) => i.variantId !== variantId));
        } else {
            setItems((prev) =>
                prev.map((i) => (i.variantId === variantId ? { ...i, quantity } : i))
            );
        }
    }, []);

    const clearCart = useCallback(() => setItems([]), []);
    const clearLastAdded = useCallback(() => setLastAdded(null), []);

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                itemCount,
                totalPrice,
                lastAdded,
                openCart,
                closeCart,
                toggleCart,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                clearLastAdded,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

/* ─── Hook ─── */

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) {
        throw new Error("useCart must be used within a <CartProvider>");
    }
    return ctx;
}
