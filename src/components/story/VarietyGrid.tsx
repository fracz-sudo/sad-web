"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function VarietyGrid() {
    const crops = [
        {
            name: "Trnky (Švestky)",
            count: "8 odrůd",
            varieties: ["Toptaste", "Čačanská rodná", "Haganta", "Valor", "Duranzie", "Wangenheimova", "Gabrovská", "Hanita"],
            icon: (
                <Image
                    src="/assets/icons/trnka.png"
                    alt="Trnka"
                    width={48}
                    height={48}
                    className="w-10 h-10 object-contain drop-shadow-sm"
                />
            ),
            color: "bg-plum-100 text-plum-700",
            iconBg: "bg-plum-200",
            delay: 0,
        },
        {
            name: "Jablka",
            count: "6 odrůd",
            varieties: ["Angold", "Topaz", "Heliodor", "Rubinola", "Gala", "Denár"],
            icon: (
                <Image
                    src="/assets/icons/jablko.png"
                    alt="Jablko"
                    width={48}
                    height={48}
                    className="w-10 h-10 object-contain drop-shadow-sm"
                />
            ),
            color: "bg-harvest-100 text-harvest-700",
            iconBg: "bg-harvest-200",
            delay: 0.1,
        },
        {
            name: "Hrušky",
            count: "4 odrůdy",
            varieties: ["Konference", "Williams", "Electra", "Blanka"],
            icon: (
                <Image
                    src="/assets/icons/hruska.png"
                    alt="Hruška"
                    width={48}
                    height={48}
                    className="w-10 h-10 object-contain drop-shadow-sm"
                />
            ),
            color: "bg-harvest-50 text-harvest-600",
            iconBg: "bg-harvest-100",
            delay: 0.2,
        },
        {
            name: "Jahody",
            count: "2 odrůdy",
            varieties: ["Polka", "Darselekt"],
            icon: (
                <Image
                    src="/assets/icons/jahoda.png"
                    alt="Jahoda"
                    width={48}
                    height={48}
                    className="w-10 h-10 object-contain drop-shadow-sm"
                />
            ),
            color: "bg-strawberry-50 text-strawberry-700",
            iconBg: "bg-strawberry-100",
            delay: 0.3,
        },
        {
            name: "Česnek",
            count: "3 odrůdy",
            varieties: ["Bjetin", "Havel", "Štěpán"],
            icon: (
                <Image
                    src="/assets/icons/cesnek.png"
                    alt="Česnek"
                    width={48}
                    height={48}
                    className="w-10 h-10 object-contain drop-shadow-sm"
                />
            ),
            color: "bg-garlic-100 text-garlic-700",
            iconBg: "bg-garlic-200",
            delay: 0.4,
        },
    ];

    return (
        <section className="py-16 sm:py-24 bg-plum-50/50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 text-center">
                    <h2 className="font-serif text-3xl font-bold text-plum-950 sm:text-4xl">
                        Naše plodiny
                    </h2>
                    <p className="mt-4 text-lg text-plum-600">
                        Pěstujeme to, co do našeho kraje patří. Poctivé odrůdy s chutí, na kterou jste zvyklí.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {crops.map((c) => (
                        <motion.div
                            key={c.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: c.delay }}
                            className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md flex flex-col"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${c.iconBg} shadow-sm`}>
                                    {c.icon}
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl font-bold text-plum-900 group-hover:text-plum-700 transition-colors">
                                        {c.name}
                                    </h3>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-plum-400">
                                        {c.count}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-auto flex flex-wrap gap-2">
                                {c.varieties.map((variety) => (
                                    <span
                                        key={variety}
                                        className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ring-black/5 ${c.color}`}
                                    >
                                        {variety}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
