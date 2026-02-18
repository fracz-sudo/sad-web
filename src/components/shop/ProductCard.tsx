"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Cherry, Apple, Grape, Citrus, Droplets } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

/* Icon map – maps product iconName to Lucide component */
const iconMap = {
    cherry: Cherry,
    apple: Apple,
    grape: Grape,
    citrus: Citrus,
    droplets: Droplets,
} as const;

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();
    const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
    const [justAdded, setJustAdded] = useState(false);

    const selectedVariant = product.variants[selectedVariantIndex];
    const IconComponent = iconMap[product.iconName];

    const handleAddToCart = () => {
        addItem({
            variantId: selectedVariant.id,
            productId: product.id,
            productName: product.name,
            size: selectedVariant.size,
            price: selectedVariant.price,
        });

        // Visual feedback on button
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1500);
    };

    return (
        <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-plum-100/60 bg-white shadow-sm transition-all duration-500 hover:shadow-md hover:-translate-y-0.5">
            {/* ─── Placeholder Image Block ─── */}
            {/* ─── Image Block ─── */}
            <div
                className={`relative flex h-52 items-center justify-center overflow-hidden ${product.accentBg} sm:h-56`}
            >
                {product.image ? (
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <>
                        {/* Grain overlay for material authenticity */}
                        <div
                            className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
                            style={{
                                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                            }}
                        />
                        <IconComponent
                            className={`h-16 w-16 ${product.accentText} opacity-80 transition-transform duration-500 group-hover:scale-110`}
                            strokeWidth={1.2}
                        />
                    </>
                )}
            </div>

            {/* ─── Card Body ─── */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Product Type Badge */}
                <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-plum-400">
                    {product.type === "jam"
                        ? "Domácí povidla"
                        : product.type === "dried-fruit"
                            ? "Sušené ovoce"
                            : "Mošt"}
                </span>

                {/* Product Name – Serif */}
                <h3 className="font-serif text-xl font-semibold leading-tight text-plum-950 sm:text-[1.35rem]">
                    {product.name}
                </h3>

                {/* Description */}
                <p className="mt-2 flex-1 text-sm leading-relaxed text-plum-600/80">
                    {product.description}
                </p>

                {/* ─── Size Selector (Pill Toggles) ─── */}
                {product.variants.length > 1 && (
                    <div className="mt-4 flex gap-2">
                        {product.variants.map((variant, idx) => (
                            <button
                                key={variant.id}
                                onClick={() => setSelectedVariantIndex(idx)}
                                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${idx === selectedVariantIndex
                                    ? "bg-plum-900 text-white shadow-sm"
                                    : "bg-plum-50 text-plum-600 hover:bg-plum-100"
                                    }`}
                                style={{
                                    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                                }}
                            >
                                {variant.size}
                            </button>
                        ))}
                    </div>
                )}

                {/* ─── Price + Add to Cart ─── */}
                <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-2xl font-bold tabular-nums text-plum-950">
                        {selectedVariant.price}&nbsp;Kč
                    </span>

                    <button
                        onClick={handleAddToCart}
                        disabled={justAdded}
                        className={`flex min-h-[48px] items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.96] ${justAdded
                            ? "bg-harvest-500 text-white"
                            : "bg-plum-700 text-white shadow-md hover:bg-plum-600 hover:shadow-lg"
                            }`}
                        style={{
                            transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                            boxShadow: justAdded
                                ? undefined
                                : "0 2px 12px oklch(0.45 0.20 305 / 0.2)",
                        }}
                    >
                        <ShoppingCart className="h-4 w-4" />
                        <span>{justAdded ? "Přidáno ✓" : "Do košíku"}</span>
                    </button>
                </div>
            </div>
        </article>
    );
}
