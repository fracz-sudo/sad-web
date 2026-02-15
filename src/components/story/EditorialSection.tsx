"use client";

import { motion } from "framer-motion";
import StoryImage from "./StoryImage";
import { ReactNode } from "react";

interface EditorialSectionProps {
    title: string;
    children: ReactNode; // Text content
    imageSrc: string;
    imageAlt: string;
    orientation?: "left" | "right";
    badge?: string;
}

export default function EditorialSection({
    title,
    children,
    imageSrc,
    imageAlt,
    orientation = "left",
    badge,
}: EditorialSectionProps) {
    const isLeft = orientation === "left";

    return (
        <section className="overflow-hidden py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                    {/* Text Column */}
                    <motion.div
                        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`flex flex-col justify-center ${!isLeft ? "lg:order-2" : ""
                            }`}
                    >
                        {badge && (
                            <span className="mb-4 inline-block w-fit rounded-full bg-plum-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-plum-700">
                                {badge}
                            </span>
                        )}
                        <h2 className="mb-6 font-serif text-3xl font-bold text-plum-950 sm:text-4xl">
                            {title}
                        </h2>
                        <div className="prose prose-plum prose-lg text-plum-700/80">
                            {children}
                        </div>
                    </motion.div>

                    {/* Image Column */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl ${!isLeft ? "lg:order-1" : ""
                            }`}
                    >
                        <StoryImage src={imageSrc} alt={imageAlt} fill />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
