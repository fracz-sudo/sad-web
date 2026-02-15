"use client";

import Image, { type ImageProps } from "next/image";

interface StoryImageProps extends Omit<ImageProps, "alt"> {
    alt: string;
    className?: string;
    priority?: boolean;
}

export default function StoryImage({
    className = "",
    alt,
    ...props
}: StoryImageProps) {
    return (
        <div className={`relative h-full w-full overflow-hidden ${className}`}>
            {/* Noise Texture Overlay for "Material Authenticity" */}
            <div
                className="pointer-events-none absolute inset-0 z-10 opacity-[0.15] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Actual Image */}
            <Image
                alt={alt}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                {...props}
            />
        </div>
    );
}
