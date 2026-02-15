"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Truck, MapPin, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useOrder } from "@/context/OrderContext";
import { generateSpaydString, generateOrderId } from "@/lib/spayd";

/* ─── Field validation helpers ─── */

interface FormErrors {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
}

function validateForm(
    data: { name: string; email: string; phone: string; address: string },
    needsAddress: boolean
): FormErrors {
    const errors: FormErrors = {};
    if (!data.name.trim()) errors.name = "Vyplňte jméno";
    if (!data.email.trim()) errors.email = "Vyplňte e-mail";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        errors.email = "Neplatný formát e-mailu";
    if (!data.phone.trim()) errors.phone = "Vyplňte telefon";
    else if (!/^[+]?[\d\s-]{9,}$/.test(data.phone.replace(/\s/g, "")))
        errors.phone = "Neplatný formát telefonu";
    if (needsAddress && !data.address.trim())
        errors.address = "Vyplňte adresu pro doručení";
    return errors;
}

export default function CheckoutPage() {
    const router = useRouter();
    const { items, totalPrice, clearCart, isMounted } = useCart();
    const { setOrder } = useOrder();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">(
        "pickup"
    );
    const [address, setAddress] = useState("");
    const [note, setNote] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [touched, setTouched] = useState<Record<string, boolean>>({});

    const needsAddress = deliveryMethod === "delivery";

    // Wait for localStorage hydration before deciding cart state
    if (!isMounted) {
        return (
            <main className="flex min-h-screen items-center justify-center pt-24">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-plum-200 border-t-plum-600" />
            </main>
        );
    }

    // Show empty state only after mount confirms cart is truly empty
    if (items.length === 0) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
                <div className="mx-auto max-w-md">
                    <p className="font-serif text-2xl font-semibold text-plum-800">
                        Váš košík je prázdný
                    </p>
                    <p className="mt-3 text-plum-500">
                        Přidejte si něco z&nbsp;našeho e-shopu a&nbsp;vraťte se.
                    </p>
                    <a
                        href="/#eshop"
                        className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-plum-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-plum-600"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Zpět na E-shop
                    </a>
                </div>
            </main>
        );
    }

    const handleBlur = (field: string) => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        setErrors(validateForm({ name, email, phone, address }, needsAddress));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const formErrors = validateForm(
            { name, email, phone, address },
            needsAddress
        );
        setErrors(formErrors);
        setTouched({ name: true, email: true, phone: true, address: true });

        if (Object.keys(formErrors).length > 0) return;

        // Generate order
        const orderId = generateOrderId();
        const spaydString = generateSpaydString({
            amount: totalPrice,
            message: `Objednavka ${orderId} - ${name}`,
            variableSymbol: orderId.replace(/-/g, ""),
        });

        setOrder({
            orderId,
            name,
            email,
            phone,
            deliveryMethod,
            address,
            note,
            items: [...items],
            totalPrice,
            spaydString,
        });

        clearCart();
        router.push("/success");
    };

    return (
        <main className="relative min-h-screen bg-cream pt-24 pb-16">
            {/* Grain texture */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.025] mix-blend-overlay"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                {/* Back link */}
                <a
                    href="/#eshop"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-plum-400 transition-colors hover:text-plum-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Zpět na E-shop
                </a>

                {/* Page heading */}
                <h1 className="mb-10 font-serif text-4xl font-bold text-plum-950 sm:text-5xl">
                    Dokončení objednávky
                </h1>

                <form onSubmit={handleSubmit}>
                    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
                        {/* ─── Left Column: Form ─── */}
                        <div className="space-y-8">
                            {/* Contact Info */}
                            <fieldset className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
                                <legend className="mb-6 font-serif text-xl font-semibold text-plum-900">
                                    Kontaktní údaje
                                </legend>

                                <div className="space-y-5">
                                    <InputField
                                        label="Jméno a příjmení"
                                        value={name}
                                        onChange={setName}
                                        onBlur={() => handleBlur("name")}
                                        error={touched.name ? errors.name : undefined}
                                        required
                                        autoComplete="name"
                                    />
                                    <InputField
                                        label="E-mail"
                                        type="email"
                                        value={email}
                                        onChange={setEmail}
                                        onBlur={() => handleBlur("email")}
                                        error={touched.email ? errors.email : undefined}
                                        required
                                        autoComplete="email"
                                    />
                                    <InputField
                                        label="Telefon"
                                        type="tel"
                                        value={phone}
                                        onChange={setPhone}
                                        onBlur={() => handleBlur("phone")}
                                        error={touched.phone ? errors.phone : undefined}
                                        required
                                        autoComplete="tel"
                                        placeholder="+420"
                                    />
                                </div>
                            </fieldset>

                            {/* Delivery Method */}
                            <fieldset className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
                                <legend className="mb-6 font-serif text-xl font-semibold text-plum-900">
                                    Způsob převzetí
                                </legend>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <DeliveryOption
                                        icon={<MapPin className="h-5 w-5" />}
                                        label="Osobní odběr"
                                        description="Jindřichov 42 (okres Přerov)"
                                        selected={deliveryMethod === "pickup"}
                                        onClick={() => setDeliveryMethod("pickup")}
                                    />
                                    <DeliveryOption
                                        icon={<Truck className="h-5 w-5" />}
                                        label="Doručení"
                                        description="Balíkovna / Zásilkovna"
                                        selected={deliveryMethod === "delivery"}
                                        onClick={() => setDeliveryMethod("delivery")}
                                    />
                                </div>

                                {/* Conditional Address */}
                                {needsAddress && (
                                    <div className="mt-5">
                                        <InputField
                                            label="Doručovací adresa"
                                            value={address}
                                            onChange={setAddress}
                                            onBlur={() => handleBlur("address")}
                                            error={touched.address ? errors.address : undefined}
                                            required
                                            autoComplete="street-address"
                                            placeholder="Ulice, město, PSČ"
                                        />
                                    </div>
                                )}
                            </fieldset>

                            {/* Note */}
                            <fieldset className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
                                <legend className="mb-4 font-serif text-xl font-semibold text-plum-900">
                                    Poznámka
                                </legend>
                                <textarea
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    className="w-full rounded-xl border border-plum-100 bg-cream/50 px-4 py-3 text-base text-plum-950 outline-none transition-colors focus:border-plum-400 focus:ring-2 focus:ring-plum-100"
                                    rows={3}
                                    placeholder="Máte nějaký speciální požadavek?"
                                />
                            </fieldset>
                        </div>

                        {/* ─── Right Column: Order Summary (Sticky) ─── */}
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <div className="rounded-2xl border border-plum-100 bg-white p-6 shadow-sm sm:p-8">
                                <h2 className="mb-6 font-serif text-xl font-semibold text-plum-900">
                                    Shrnutí objednávky
                                </h2>

                                <ul className="divide-y divide-plum-50">
                                    {items.map((item) => (
                                        <li
                                            key={item.variantId}
                                            className="flex items-center justify-between py-3"
                                        >
                                            <div>
                                                <span className="text-sm font-medium text-plum-900">
                                                    {item.productName}
                                                </span>
                                                <span className="ml-2 text-xs text-plum-400">
                                                    {item.size} × {item.quantity}
                                                </span>
                                            </div>
                                            <span className="text-sm font-semibold tabular-nums text-plum-800">
                                                {item.price * item.quantity}&nbsp;Kč
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-4 flex items-center justify-between border-t border-plum-100 pt-4">
                                    <span className="text-base font-semibold text-plum-900">
                                        Celkem
                                    </span>
                                    <span className="text-2xl font-bold tabular-nums text-plum-950">
                                        {totalPrice}&nbsp;Kč
                                    </span>
                                </div>

                                {/* Trust info */}
                                <p className="mt-4 rounded-lg bg-garlic-50 p-3 text-xs leading-relaxed text-garlic-600">
                                    Po odeslání obdržíte QR kód pro platbu bankovním převodem
                                    a&nbsp;potvrzení na e-mail.
                                </p>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="mt-6 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-plum-700 px-6 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-300 hover:bg-plum-600 hover:shadow-xl active:scale-[0.97]"
                                    style={{
                                        transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                                        boxShadow:
                                            "0 4px 20px oklch(0.45 0.20 305 / 0.3), 0 1px 3px oklch(0.18 0.08 305 / 0.1)",
                                    }}
                                >
                                    Závazně objednat
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
}

/* ═══════════════════════════════════════════
   Sub-components
   ═══════════════════════════════════════════ */

function InputField({
    label,
    value,
    onChange,
    onBlur,
    error,
    type = "text",
    required,
    autoComplete,
    placeholder,
}: {
    label: string;
    value: string;
    onChange: (val: string) => void;
    onBlur?: () => void;
    error?: string;
    type?: string;
    required?: boolean;
    autoComplete?: string;
    placeholder?: string;
}) {
    return (
        <div>
            <label className="mb-1.5 block text-sm font-medium text-plum-700">
                {label}
                {required && <span className="ml-0.5 text-strawberry-500">*</span>}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onBlur={onBlur}
                autoComplete={autoComplete}
                placeholder={placeholder}
                className={`w-full rounded-xl border px-4 py-3 text-base text-plum-950 outline-none transition-colors focus:ring-2 ${error
                    ? "border-strawberry-400 bg-strawberry-50/30 focus:border-strawberry-500 focus:ring-strawberry-100"
                    : "border-plum-100 bg-cream/50 focus:border-plum-400 focus:ring-plum-100"
                    }`}
            />
            {error && (
                <p className="mt-1.5 text-xs font-medium text-strawberry-500">
                    {error}
                </p>
            )}
        </div>
    );
}

function DeliveryOption({
    icon,
    label,
    description,
    selected,
    onClick,
}: {
    icon: React.ReactNode;
    label: string;
    description: string;
    selected: boolean;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex min-h-[72px] w-full items-center gap-4 rounded-xl border-2 px-4 py-4 text-left transition-all duration-300 ${selected
                ? "border-plum-500 bg-plum-50 shadow-sm"
                : "border-plum-100 bg-white hover:border-plum-200 hover:bg-plum-50/50"
                }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)" }}
        >
            <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${selected ? "bg-plum-500 text-white" : "bg-plum-100 text-plum-400"
                    }`}
            >
                {icon}
            </div>
            <div>
                <p
                    className={`text-sm font-semibold ${selected ? "text-plum-900" : "text-plum-700"
                        }`}
                >
                    {label}
                </p>
                <p className="text-xs text-plum-400">{description}</p>
            </div>
        </button>
    );
}
