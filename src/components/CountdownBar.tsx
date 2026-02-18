"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

interface CountdownBarProps {
    /** ISO date string for the target date, e.g. "2026-06-15T08:00:00" */
    targetDate: string;
    /** Display label, e.g. "Samosběr jahod" */
    label: string;
    /** Color variant – controls accent colors */
    variant: "strawberry" | "garlic";
    /** Text shown when countdown reaches zero */
    activeText?: string;
    /** Emoji/icon for the bar - DEPRECATED in favor of automatic image selection */
    icon?: string;
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft | null {
    const diff = new Date(targetDate).getTime() - Date.now();
    if (diff <= 0) return null;

    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    };
}

export default function CountdownBar({
    targetDate,
    label,
    variant,
    activeText = "Samosběr právě probíhá!",
    icon,
}: CountdownBarProps) {
    // Start with null – no time calculation during SSR to avoid hydration mismatch
    const [mounted, setMounted] = useState(false);
    const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
    const [isActive, setIsActive] = useState(false);

    const tick = useCallback(() => {
        const remaining = calculateTimeLeft(targetDate);
        if (remaining === null) {
            setIsActive(true);
            setTimeLeft(null);
        } else {
            setTimeLeft(remaining);
        }
    }, [targetDate]);

    // Only start ticking after component mounts on the client
    useEffect(() => {
        setMounted(true);
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, [tick]);

    // Variant styles
    const styles = {
        strawberry: {
            bg: "bg-strawberry-50",
            border: "border-strawberry-200",
            accent: "text-strawberry-600",
            label: "text-strawberry-500",
            badge: "bg-strawberry-500 text-white",
            numberBg: "bg-strawberry-100",
            activeBg: "bg-harvest-500",
            activeText: "text-white",
            iconSrc: "/assets/icons/jahoda.png",
        },
        garlic: {
            bg: "bg-garlic-50",
            border: "border-garlic-300",
            accent: "text-garlic-600",
            label: "text-garlic-600",
            badge: "bg-garlic-500 text-white",
            numberBg: "bg-garlic-100",
            activeBg: "bg-harvest-500",
            activeText: "text-white",
            iconSrc: "/assets/icons/cesnek.png",
        },
    };

    const s = styles[variant];

    // Icon component helper
    const IconComponent = () => (
        <Image
            src={s.iconSrc}
            alt={label}
            width={40}
            height={40}
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-sm"
        />
    );

    // Active state – harvest is on!
    if (isActive) {
        return (
            <div
                className={`${s.activeBg} ${s.activeText} rounded-2xl px-6 py-5 shadow-md transition-all duration-700`}
                style={{
                    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                }}
            >
                <div className="flex items-center justify-center gap-3 sm:justify-start">
                    <IconComponent />
                    <span className="text-lg font-semibold sm:text-xl">{activeText}</span>
                    <span className="ml-auto hidden rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm sm:inline-block">
                        🟢 Otevřeno
                    </span>
                </div>
            </div>
        );
    }

    // Countdown state
    return (
        <div
            className={`${s.bg} ${s.border} rounded-2xl border px-5 py-4 shadow-sm transition-all duration-500 sm:px-6 sm:py-5`}
            style={{
                transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
            }}
        >
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                {/* Label */}
                <div className="flex items-center gap-3">
                    <IconComponent />
                    <span className={`${s.label} text-base font-semibold sm:text-lg`}>
                        {label}
                    </span>
                </div>

                {/* Countdown numbers */}
                {!mounted ? (
                    /* SSR skeleton – static placeholder, no time-dependent values */
                    <div className="flex items-center gap-2 sm:gap-3">
                        <CountdownUnit value={null} unit="dní" bgClass={s.numberBg} accentClass={s.accent} />
                        <span className={`${s.accent} text-lg font-light opacity-40`}>:</span>
                        <CountdownUnit value={null} unit="hod" bgClass={s.numberBg} accentClass={s.accent} />
                        <span className={`${s.accent} text-lg font-light opacity-40`}>:</span>
                        <CountdownUnit value={null} unit="min" bgClass={s.numberBg} accentClass={s.accent} />
                        <span className={`${s.accent} text-lg font-light opacity-40`}>:</span>
                        <CountdownUnit value={null} unit="sek" bgClass={s.numberBg} accentClass={s.accent} />
                    </div>
                ) : timeLeft && (
                    <div className="flex items-center gap-2 sm:gap-3">
                        <CountdownUnit value={timeLeft.days} unit="dní" bgClass={s.numberBg} accentClass={s.accent} />
                        <span className={`${s.accent} text-lg font-light opacity-40`}>:</span>
                        <CountdownUnit value={timeLeft.hours} unit="hod" bgClass={s.numberBg} accentClass={s.accent} />
                        <span className={`${s.accent} text-lg font-light opacity-40`}>:</span>
                        <CountdownUnit value={timeLeft.minutes} unit="min" bgClass={s.numberBg} accentClass={s.accent} />
                        <span className={`${s.accent} text-lg font-light opacity-40`}>:</span>
                        <CountdownUnit value={timeLeft.seconds} unit="sek" bgClass={s.numberBg} accentClass={s.accent} />
                    </div>
                )}
            </div>
        </div>
    );
}

function CountdownUnit({
    value,
    unit,
    bgClass,
    accentClass,
}: {
    value: number | null;
    unit: string;
    bgClass: string;
    accentClass: string;
}) {
    return (
        <div className={`${bgClass} flex flex-col items-center rounded-lg px-3 py-2 min-w-[52px]`}>
            <span className={`${accentClass} text-xl font-bold tabular-nums leading-none sm:text-2xl`}>
                {value !== null ? String(value).padStart(2, "0") : (
                    <span className="inline-block h-6 w-8 animate-pulse rounded bg-current opacity-10" />
                )}
            </span>
            <span className={`${accentClass} mt-1 text-[10px] uppercase tracking-widest opacity-60`}>
                {unit}
            </span>
        </div>
    );
}
