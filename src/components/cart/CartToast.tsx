"use client";

import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartToast() {
    const { lastAdded, clearLastAdded } = useCart();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (lastAdded) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
                // Clear after exit animation
                setTimeout(clearLastAdded, 400);
            }, 2500);
            return () => clearTimeout(timer);
        }
    }, [lastAdded, clearLastAdded]);

    if (!lastAdded) return null;

    return (
        <div
            className={`fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 transition-all duration-500 ${visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)" }}
            role="status"
            aria-live="polite"
        >
            <div className="flex items-center gap-3 rounded-2xl border border-harvest-400/30 bg-harvest-600 px-5 py-3.5 text-white shadow-xl">
                <CheckCircle className="h-5 w-5 shrink-0 text-white/90" />
                <div className="text-sm">
                    <span className="font-semibold">{lastAdded.productName}</span>
                    <span className="ml-1 opacity-80">({lastAdded.size})</span>
                    <span className="ml-1 opacity-80">přidáno do košíku</span>
                </div>
            </div>
        </div>
    );
}
