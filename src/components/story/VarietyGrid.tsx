"use client";

import { motion } from "framer-motion";
import { Star, Leaf, Droplets } from "lucide-react";

export default function VarietyGrid() {
    const varieties = [
        {
            name: "Toptaste",
            subtitle: "Naše hvězda",
            desc: "Největší produkce s extrémní cukernatostí (23–27° Brix). Ideální na povidla i pálení.",
            icon: <Star className="h-6 w-6 text-white" />,
            color: "bg-plum-600",
            delay: 0,
        },
        {
            name: "Haganta",
            subtitle: "Obří plody",
            desc: "Pozdní odrůda dozrávající v září/říjnu. Plody až 70g.",
            icon: <Leaf className="h-6 w-6 text-white" />,
            color: "bg-plum-500",
            delay: 0.1,
        },
        {
            name: "Čačanská rodná",
            subtitle: "Na sušení",
            desc: "Jde skvěle od pecky, což z ní dělá favoritku pro naše sušené švestky.",
            icon: <Droplets className="h-6 w-6 text-white" />,
            color: "bg-plum-400",
            delay: 0.2,
        },
        {
            name: "Jablka & Hrušně",
            subtitle: "Topaz, Angold, Konference",
            desc: "Pěstujeme také zimní jablka a šťavnaté hrušky.",
            icon: <span className="text-xl">🍏</span>,
            color: "bg-harvest-500",
            delay: 0.3,
        },
    ];

    return (
        <section className="py-16 sm:py-24 bg-plum-50/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="font-serif text-3xl font-bold text-plum-950 sm:text-4xl">
                        Naše odrůdy
                    </h2>
                    <p className="mt-4 text-lg text-plum-600">
                        238 švestek, 21 jabloní a 10 hrušní na bujných podnožích myrobalán.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {varieties.map((v) => (
                        <motion.div
                            key={v.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: v.delay }}
                            className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                        >
                            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${v.color} shadow-lg`}>
                                {v.icon}
                            </div>
                            <h3 className="font-serif text-xl font-bold text-plum-900 group-hover:text-plum-700 transition-colors">
                                {v.name}
                            </h3>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-plum-400">
                                {v.subtitle}
                            </p>
                            <p className="text-sm leading-relaxed text-plum-600">
                                {v.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
