"use client";

import { motion } from "framer-motion";

export default function StoryHero() {
    return (
        <section className="relative flex min-h-[60vh] w-full items-center justify-center overflow-hidden bg-plum-950 px-6 py-24 text-center">
            {/* Noise Texture for Material Authenticity */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.2, 0, 0, 1] }}
                className="relative z-10 max-w-4xl"
            >
                <span className="mb-6 block text-sm font-medium uppercase tracking-[0.2em] text-plum-200/60">
                    Náš příběh
                </span>

                <h1 className="font-serif text-4xl font-bold italic leading-tight text-cream sm:text-6xl md:text-7xl lg:leading-[1.1]">
                    "Stromy jsou pro nás důležité nejen proto, že poskytují ovoce, ale i proto, že jsou krásné a tím obohacují náš život."
                </h1>

                <div className="mx-auto my-12 h-1 w-24 rounded-full bg-cream/20" />

                <p className="mx-auto max-w-2xl text-lg leading-relaxed text-plum-100/80 sm:text-xl">
                    Sad v Jindřichově u Hranic byl založen na podzim roku 2015.
                    Na ploše 1 hektaru jsme vysadili 238 švestek, 21 jabloní a 10 hrušní.
                </p>
            </motion.div>
        </section>
    );
}
