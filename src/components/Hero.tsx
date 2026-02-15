"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Trigger entrance animation after mount
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative min-h-[100svh] w-full overflow-hidden">
            {/* Background Image */}
            <Image
                src="/images/hero.png"
                alt="Švestkový sad – pohled na kvetoucí ovocný sad"
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
                quality={90}
            />

            {/* Gradient Overlay – dark bottom for text legibility */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(to bottom, oklch(0.18 0.08 305 / 0.15) 0%, oklch(0.18 0.08 305 / 0.30) 40%, oklch(0.18 0.08 305 / 0.75) 100%)",
                }}
            />

            {/* Subtle grain texture overlay for material authenticity */}
            <div
                className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-16 sm:px-12 md:px-20 lg:px-28 lg:pb-24">
                <div
                    className={`max-w-2xl transition-all duration-1000 ${isVisible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-8 opacity-0"
                        }`}
                    style={{
                        transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                    }}
                >
                    {/* Eyebrow */}
                    <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-white/70 sm:text-base">
                        Rodinný ovocný sad · Jindřichov
                    </p>

                    {/* Main Heading – Editorial Serif */}
                    <h1
                        className="font-serif text-5xl font-bold leading-[1.1] text-white sm:text-6xl md:text-7xl lg:text-8xl"
                        style={{
                            textShadow: "0 2px 40px oklch(0.18 0.08 305 / 0.3)",
                        }}
                    >
                        Švestkový
                        <br />
                        <span className="text-plum-200">Sad</span>
                    </h1>

                    {/* Subtitle */}
                    <p
                        className={`mt-6 max-w-lg text-lg leading-relaxed text-white/85 sm:text-xl transition-all duration-1000 delay-200 ${isVisible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-6 opacity-0"
                            }`}
                        style={{
                            transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                        }}
                    >
                        Pěstujeme s&nbsp;láskou od&nbsp;roku 2016. Domácí povidla, sušené
                        ovoce a&nbsp;samosběr jahod i&nbsp;česneku přímo z&nbsp;našeho sadu.
                    </p>

                    {/* CTA Buttons – min 44×44px touch targets */}
                    <div
                        className={`mt-10 flex flex-col gap-4 sm:flex-row sm:gap-5 transition-all duration-1000 delay-400 ${isVisible
                                ? "translate-y-0 opacity-100"
                                : "translate-y-6 opacity-0"
                            }`}
                        style={{
                            transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                        }}
                    >
                        {/* Primary CTA */}
                        <a
                            href="#eshop"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-plum-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-plum-400 hover:shadow-xl active:scale-[0.97]"
                            style={{
                                transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                                boxShadow:
                                    "0 4px 20px oklch(0.45 0.20 305 / 0.35), 0 1px 3px oklch(0.18 0.08 305 / 0.15)",
                            }}
                        >
                            Navštívit E-shop
                        </a>

                        {/* Secondary CTA – Ghost/Outline */}
                        <a
                            href="#pribeh"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-white/30 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/10 active:scale-[0.97]"
                            style={{
                                transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                            }}
                        >
                            Náš příběh
                        </a>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div
                    className={`absolute bottom-6 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-700 ${isVisible ? "opacity-60" : "opacity-0"
                        }`}
                >
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-xs tracking-widest text-white/50">
                            SCROLL
                        </span>
                        <div className="h-8 w-[1px] animate-pulse bg-gradient-to-b from-white/50 to-transparent" />
                    </div>
                </div>
            </div>
        </section>
    );
}
