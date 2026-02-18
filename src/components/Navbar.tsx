"use client";

import { ShoppingBag, Trees, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const { itemCount, toggleCart } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [cartBounce, setCartBounce] = useState(false);
    const pathname = usePathname();

    // Pages that need dark navbar text by default (no hero image)
    const isDarkHeader = pathname.startsWith("/blog") || pathname === "/kontakt";

    // Track scroll for backdrop change
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Bounce animation when item count changes
    useEffect(() => {
        if (itemCount > 0) {
            setCartBounce(true);
            const timer = setTimeout(() => setCartBounce(false), 600);
            return () => clearTimeout(timer);
        }
    }, [itemCount]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "bg-cream/90 shadow-sm backdrop-blur-md"
                : "bg-transparent"
                }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)" }}
        >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
                {/* Logo */}
                <a
                    href="/"
                    className={`flex items-center gap-2.5 transition-colors duration-300 ${isScrolled || isDarkHeader ? "text-plum-900" : "text-white"
                        }`}
                >
                    <Trees className="h-6 w-6" />
                    <span className="font-serif text-xl font-bold tracking-tight">
                        Švestkový Sad
                    </span>
                </a>

                {/* Desktop Nav Links */}
                <div className="hidden items-center gap-8 md:flex">
                    {[
                        { href: "/#eshop", label: "E-shop" },
                        { href: "/o-sadu", label: "O sadu" },
                        { href: "/blog", label: "Blog" },
                        { href: "/kontakt", label: "Kontakt" },
                    ].map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:opacity-80 ${isScrolled || isDarkHeader ? "text-plum-800" : "text-white/90"
                                }`}
                        >
                            {link.label}
                        </a>
                    ))}

                    {/* Cart Button */}
                    <button
                        onClick={toggleCart}
                        className={`relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-all duration-300 ${isScrolled || isDarkHeader
                            ? "bg-plum-100 text-plum-700 hover:bg-plum-200"
                            : "bg-white/15 text-white backdrop-blur-sm hover:bg-white/25"
                            } ${cartBounce ? "animate-bounce-subtle" : ""}`}
                        aria-label={`Košík – ${itemCount} položek`}
                    >
                        <ShoppingBag className="h-5 w-5" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-strawberry-500 px-1 text-[11px] font-bold text-white">
                                {itemCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* Mobile: Cart + Menu */}
                <div className="flex items-center gap-3 md:hidden">
                    <button
                        onClick={toggleCart}
                        className={`relative flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-all duration-300 ${isScrolled || isDarkHeader
                            ? "bg-plum-100 text-plum-700"
                            : "bg-white/15 text-white backdrop-blur-sm"
                            } ${cartBounce ? "animate-bounce-subtle" : ""}`}
                        aria-label={`Košík – ${itemCount} položek`}
                    >
                        <ShoppingBag className="h-5 w-5" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-strawberry-500 px-1 text-[11px] font-bold text-white">
                                {itemCount}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors duration-300 ${isScrolled || isDarkHeader
                            ? "text-plum-800"
                            : "text-white"
                            }`}
                        aria-label="Menu"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <div className="border-t border-plum-100/20 bg-cream/95 px-6 py-4 backdrop-blur-md md:hidden">
                    {[
                        { href: "/#eshop", label: "E-shop" },
                        { href: "/o-sadu", label: "O sadu" },
                        { href: "/blog", label: "Blog" },
                        { href: "/kontakt", label: "Kontakt" },
                    ].map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-3 text-base font-medium text-plum-800 transition-colors hover:text-plum-500"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
}
