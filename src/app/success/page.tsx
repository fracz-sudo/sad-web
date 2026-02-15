"use client";

import { QRCodeSVG } from "qrcode.react";
import { CheckCircle, Copy, ArrowLeft, Mail, Download } from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import { MY_IBAN } from "@/lib/spayd";
import { useState, useRef, useCallback } from "react";

export default function SuccessPage() {
    const { order } = useOrder();
    const [copied, setCopied] = useState(false);
    const qrRef = useRef<HTMLDivElement>(null);

    const handleCopyIban = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(MY_IBAN);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Fallback for older browsers
            const el = document.createElement("textarea");
            el.value = MY_IBAN;
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    }, []);

    const handleDownloadQR = useCallback(() => {
        if (!qrRef.current) return;
        const svg = qrRef.current.querySelector("svg");
        if (!svg) return;

        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();

        img.onload = () => {
            canvas.width = 400;
            canvas.height = 400;
            ctx?.drawImage(img, 0, 0, 400, 400);
            const url = canvas.toDataURL("image/png");
            const a = document.createElement("a");
            a.href = url;
            a.download = `qr-platba-${order?.orderId || "objednavka"}.png`;
            a.click();
        };

        img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
    }, [order?.orderId]);

    // No order data – user likely navigated directly
    if (!order) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
                <div className="mx-auto max-w-md">
                    <p className="font-serif text-2xl font-semibold text-plum-800">
                        Žádná objednávka k&nbsp;zobrazení
                    </p>
                    <p className="mt-3 text-plum-500">
                        Pokud jste objednávku již odeslali, zkontrolujte svůj&nbsp;e-mail.
                    </p>
                    <a
                        href="/"
                        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-plum-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-plum-600"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Zpět na hlavní stránku
                    </a>
                </div>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen bg-cream pt-24 pb-16">
            {/* Grain texture */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative z-10 mx-auto max-w-2xl px-4 sm:px-6">
                {/* ─── Success Banner ─── */}
                <div className="mb-10 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-harvest-500">
                        <CheckCircle className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="font-serif text-3xl font-bold text-plum-950 sm:text-4xl">
                        Děkujeme! Už se to chystá.
                    </h1>
                    <p className="mt-3 text-lg text-plum-600">
                        Objednávka{" "}
                        <span className="font-semibold text-plum-800">
                            #{order.orderId}
                        </span>{" "}
                        byla přijata.
                    </p>
                </div>

                {/* ─── QR Payment Trust Box ─── */}
                <div className="rounded-2xl border border-garlic-200 bg-white p-6 shadow-md sm:p-10">
                    <h2 className="mb-2 text-center font-serif text-xl font-semibold text-plum-900">
                        Zaplaťte převodem
                    </h2>
                    <p className="mb-8 text-center text-sm leading-relaxed text-plum-500">
                        Pro dokončení objednávky naskenujte QR kód v&nbsp;bankovní aplikaci
                        nebo zadejte údaje ručně.
                    </p>

                    {/* QR Code */}
                    <div
                        ref={qrRef}
                        className="mx-auto mb-6 flex h-64 w-64 items-center justify-center rounded-2xl border border-plum-50 bg-white p-4 shadow-sm sm:h-72 sm:w-72"
                    >
                        <QRCodeSVG
                            value={order.spaydString}
                            size={220}
                            level="M"
                            bgColor="transparent"
                            fgColor="oklch(0.18 0.08 305)"
                        />
                    </div>

                    {/* Download QR */}
                    <div className="mb-8 text-center">
                        <button
                            onClick={handleDownloadQR}
                            className="inline-flex items-center gap-2 rounded-lg bg-plum-50 px-4 py-2 text-sm font-medium text-plum-600 transition-colors hover:bg-plum-100"
                        >
                            <Download className="h-4 w-4" />
                            Stáhnout QR kód
                        </button>
                    </div>

                    {/* Payment Details */}
                    <div className="space-y-4 rounded-xl bg-garlic-50 p-5">
                        <DetailRow label="Číslo účtu (IBAN)" value={MY_IBAN}>
                            <button
                                onClick={handleCopyIban}
                                className="ml-2 inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-medium text-plum-500 shadow-sm transition-colors hover:bg-plum-50"
                                aria-label="Kopírovat IBAN"
                            >
                                <Copy className="h-3 w-3" />
                                {copied ? "Zkopírováno!" : "Kopírovat"}
                            </button>
                        </DetailRow>
                        <DetailRow
                            label="Částka"
                            value={`${order.totalPrice} Kč`}
                        />
                        <DetailRow label="Zpráva pro příjemce" value={`Objednavka ${order.orderId}`} />
                    </div>

                    {/* Email notice */}
                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-plum-100 bg-plum-50/50 p-4">
                        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-plum-400" />
                        <div className="text-sm leading-relaxed text-plum-600">
                            <span className="font-medium text-plum-800">
                                Potvrzení jsme odeslali na {order.email}.
                            </span>{" "}
                            Po přijetí platby vás budeme kontaktovat s&nbsp;informacemi
                            o&nbsp;
                            {order.deliveryMethod === "pickup"
                                ? "vyzvednutí"
                                : "doručení"}
                            .
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <details className="mt-6 rounded-2xl border border-plum-100 bg-white p-5 shadow-sm sm:p-6">
                    <summary className="cursor-pointer font-serif text-base font-semibold text-plum-800">
                        Detail objednávky
                    </summary>
                    <ul className="mt-4 divide-y divide-plum-50">
                        {order.items.map((item) => (
                            <li
                                key={item.variantId}
                                className="flex items-center justify-between py-2.5"
                            >
                                <span className="text-sm text-plum-700">
                                    {item.productName}{" "}
                                    <span className="text-plum-400">
                                        {item.size} × {item.quantity}
                                    </span>
                                </span>
                                <span className="text-sm font-semibold tabular-nums text-plum-800">
                                    {item.price * item.quantity}&nbsp;Kč
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-3 flex justify-between border-t border-plum-100 pt-3">
                        <span className="font-semibold text-plum-900">Celkem</span>
                        <span className="text-lg font-bold tabular-nums text-plum-950">
                            {order.totalPrice}&nbsp;Kč
                        </span>
                    </div>
                </details>

                {/* Back to home */}
                <div className="mt-8 text-center">
                    <a
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-medium text-plum-400 transition-colors hover:text-plum-700"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Zpět na hlavní stránku
                    </a>
                </div>
            </div>
        </main>
    );
}

/* ─── Helper Sub-component ─── */

function DetailRow({
    label,
    value,
    children,
}: {
    label: string;
    value: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-medium uppercase tracking-wide text-garlic-600/70">
                {label}
            </span>
            <div className="mt-1 flex items-center sm:mt-0">
                <span className="text-sm font-semibold tabular-nums text-plum-900 break-all">
                    {value}
                </span>
                {children}
            </div>
        </div>
    );
}
