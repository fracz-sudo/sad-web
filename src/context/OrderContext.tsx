"use client";

import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";
import type { CartItem } from "@/context/CartContext";

/* ─── Types ─── */

export interface OrderData {
    orderId: string;
    name: string;
    email: string;
    phone: string;
    deliveryMethod: "pickup" | "delivery";
    address: string;
    note: string;
    items: CartItem[];
    totalPrice: number;
    spaydString: string;
}

interface OrderContextValue {
    order: OrderData | null;
    setOrder: (data: OrderData) => void;
    clearOrder: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

/* ─── Provider ─── */

export function OrderProvider({ children }: { children: ReactNode }) {
    const [order, setOrderState] = useState<OrderData | null>(null);

    const setOrder = useCallback((data: OrderData) => {
        setOrderState(data);
    }, []);

    const clearOrder = useCallback(() => {
        setOrderState(null);
    }, []);

    return (
        <OrderContext.Provider value={{ order, setOrder, clearOrder }}>
            {children}
        </OrderContext.Provider>
    );
}

/* ─── Hook ─── */

export function useOrder() {
    const ctx = useContext(OrderContext);
    if (!ctx) {
        throw new Error("useOrder must be used within an <OrderProvider>");
    }
    return ctx;
}
