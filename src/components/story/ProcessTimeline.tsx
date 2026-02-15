"use client";

import { motion } from "framer-motion";
import StoryImage from "./StoryImage";

const steps = [
    {
        step: "01",
        title: "Sběr a Příprava",
        desc: "Švestky sbíráme ručně v plné zralosti. Od roku 2022 vaříme i s peckami pro zachování chuti, následně je pasírujeme.",
        image: "/assets/original/vypeckovane-trnky.png", // Using pitted image as representational for prep
        alt: "Příprava švestek",
    },
    {
        step: "02",
        title: "12 Hodin Vaření",
        desc: "Vaříme v tradičním měděném kotli na dřevě. Žádný spěch. Jen oheň, švestky a trpělivost.",
        image: "/assets/original/pocatek-vareni-povidel.png",
        alt: "Měděný kotel na začátku vaření",
    },
    {
        step: "03",
        title: "Redukce",
        desc: "Z 90 kg ovoce získáme jen 35 kg povidel. Voda se odpaří, zůstane jen silná koncentrace chuti a přírodního cukru.",
        image: "/assets/original/rozvarovani-trnek.png",
        alt: "Hustá povidla v kotli",
    },
    {
        step: "04",
        title: "Finální Pasírování",
        desc: "Výsledkem je 'švestkový lektvar' – 100% ovoce, 0% přidaného cukru. Čistá příroda ve sklenici.",
        image: "/assets/original/cezeni-trnek.png",
        alt: "Slévání hotových povidel",
    },
];

export default function ProcessTimeline() {
    return (
        <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-16 text-center">
                    <span className="mb-4 inline-block rounded-full bg-strawberry-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-strawberry-700">
                        Tradiční receptura
                    </span>
                    <h2 className="font-serif text-3xl font-bold text-plum-950 sm:text-4xl">
                        Od pecky k povidlům
                    </h2>
                    <p className="mt-4 text-lg text-plum-600">
                        12 hodin práce, 100 % ovoce, 0 % chemie.
                    </p>
                </div>

                <div className="space-y-16 sm:space-y-24">
                    {steps.map((step, index) => {
                        const isEvent = index % 2 === 0;
                        return (
                            <div
                                key={step.step}
                                className={`flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16 ${!isEvent ? "lg:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Image */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6 }}
                                    className="relative aspect-square w-full flex-1 overflow-hidden rounded-2xl shadow-xl sm:aspect-[4/3]"
                                >
                                    <StoryImage src={step.image} alt={step.alt} fill />
                                </motion.div>

                                {/* Text */}
                                <motion.div
                                    initial={{ opacity: 0, x: isEvent ? 30 : -30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    className="flex-1"
                                >
                                    <span className="block font-serif text-6xl font-bold text-plum-100/80">
                                        {step.step}
                                    </span>
                                    <h3 className="mt-2 font-serif text-2xl font-bold text-plum-900">
                                        {step.title}
                                    </h3>
                                    <p className="mt-4 text-lg leading-relaxed text-plum-600">
                                        {step.desc}
                                    </p>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
