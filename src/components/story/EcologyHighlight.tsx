"use client";

import { motion } from "framer-motion";
import StoryImage from "./StoryImage";

export default function EcologyHighlight() {
    return (
        <section className="bg-harvest-500 py-16 text-white sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="mb-6 font-serif text-3xl font-bold sm:text-4xl text-cream">
                            Život v sadu
                        </h2>
                        <div className="prose prose-lg prose-invert text-white/90">
                            <p>
                                Náš sad není jen továrna na ovoce. Je to živý organismus.
                                Meziřadí je zatravněno druhově bohatou směsí (jetel, šalvěj,
                                čekanka, kopretiny).
                            </p>
                            <ul className="mt-4 list-disc pl-5 space-y-2 marker:text-cream">
                                <li>
                                    <strong>Zadržuje vodu v krajině</strong> – díky protierozním
                                    průlehům (20 % výměry).
                                </li>
                                <li>
                                    <strong>Domov pro opylovače</strong> – máme 5 vlastních
                                    včelstev a čmeláky.
                                </li>
                                <li>
                                    <strong>Přirozené hnojení</strong> – díky jetelovinám a
                                    bakteriím Rhizobium nemusíme hnojit dusíkem.
                                </li>
                            </ul>
                            <p className="mt-6 text-xl font-medium text-cream italic">
                                "Založením sadu se zatravněním lze na jednom hektaru zachytit z
                                atmosféry několik stovek tun oxidu uhličitého."
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-square w-full rotate-2 overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl lg:aspect-[4/3]"
                    >
                        {/* Using the blooming inter-row image for ecology highlight */}
                        <StoryImage
                            src="/assets/original/kvetouci-meziradi-2017.png"
                            alt="Rozkvetlé meziřadí v sadu (2017)"
                            fill
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
