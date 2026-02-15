import { Metadata } from "next";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import HarvestStatus from "@/components/contact/HarvestStatus";

export const metadata: Metadata = {
    title: "Kontakt | Švestkový Sad",
    description:
        "Navštivte nás v Jindřichově. Samosběr ovoce, prodej povidel a moštů. Rodina Hejdukova.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-cream pt-24 pb-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-12 text-center">
                    <h1 className="font-serif text-4xl font-bold text-plum-950 sm:text-5xl">
                        Kde nás najdete
                    </h1>
                    <p className="mt-4 text-lg text-plum-600">
                        Jindřichov u Hranic, v srdci Moravské brány.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">

                    {/* 1. Contact Info Card */}
                    <div className="rounded-2xl border border-plum-100 bg-white p-8 shadow-sm">
                        <h2 className="mb-6 font-serif text-2xl font-bold text-plum-950">
                            Kontakt
                        </h2>

                        <div className="space-y-6">
                            <ContactItem
                                icon={<Phone className="h-5 w-5" />}
                                label="Telefon"
                                value="+420 737 455 318"
                                href="tel:+420737455318"
                            />
                            <ContactItem
                                icon={<Mail className="h-5 w-5" />}
                                label="E-mail"
                                value="info@svestkovysad.cz"
                                href="mailto:info@svestkovysad.cz"
                            />
                            <ContactItem
                                icon={<MapPin className="h-5 w-5" />}
                                label="Adresa"
                                value="Jindřichov 42, 753 01 (okr. Přerov)"
                                href="https://maps.google.com/?q=Jindřichov+42"
                            />
                        </div>

                        <div className="mt-8 border-t border-plum-50 pt-8">
                            <h3 className="font-serif text-lg font-bold text-plum-900 mb-4">Fakturační údaje</h3>
                            <p className="text-sm text-plum-500 leading-relaxed">
                                Rodinný sad Hejdukovi<br />
                                IČ: 12345678<br />
                                Nejsme plátci DPH.
                            </p>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <SocialButton icon={<Facebook className="h-5 w-5" />} href="#" label="Facebook" />
                            <SocialButton icon={<Instagram className="h-5 w-5" />} href="#" label="Instagram" />
                        </div>
                    </div>

                    {/* 2. Harvest Status */}
                    <HarvestStatus />

                    {/* 3. Opening Hours / Notes */}
                    <div className="rounded-2xl border border-plum-100 bg-plum-950 p-8 text-white shadow-sm">
                        <h2 className="mb-6 font-serif text-2xl font-bold text-plum-50">
                            Otevírací doba
                        </h2>
                        <ul className="space-y-4 text-plum-100">
                            <li className="flex justify-between border-b border-plum-800 pb-2">
                                <span>Pondělí - Pátek</span>
                                <span className="font-bold">8:00 - 18:00</span>
                            </li>
                            <li className="flex justify-between border-b border-plum-800 pb-2">
                                <span>Sobota</span>
                                <span className="font-bold">9:00 - 12:00</span>
                            </li>
                            <li className="flex justify-between pb-2">
                                <span>Neděle</span>
                                <span className="opacity-60">Zavřeno</span>
                            </li>
                        </ul>
                        <div className="mt-8 rounded-xl bg-plum-900 p-4 text-sm text-plum-200">
                            <p>
                                ⚠️ Pro osobní odběr povidel mimo otevírací dobu prosím volejte předem.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Map Section */}
                <div className="mt-12 overflow-hidden rounded-2xl border border-plum-100 shadow-lg">
                    {/* Placeholder Map - Using a gray generic interactive map style via grayscale filter for visual consistency */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2605.347528438125!2d17.75058777693245!3d49.62001557144574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4713da6086381ca9%3A0xe5c9c3031065e135!2sJind%C5%99ichov%2042%2C%20753%2001%20Jind%C5%99ichov!5e0!3m2!1scs!2scz!4v1709470000000!5m2!1scs!2scz"
                        width="100%"
                        height="450"
                        style={{ border: 0, filter: "grayscale(1) contrast(1.2) opacity(0.8)" }}
                        allowFullScreen={true}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Mapa Sadu"
                    ></iframe>
                </div>
            </div>
        </main>
    );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href: string }) {
    return (
        <a href={href} className="flex items-center gap-4 group transition-colors hover:text-plum-700">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-plum-50 text-plum-600 group-hover:bg-plum-100 group-hover:text-plum-800 transition-colors">
                {icon}
            </div>
            <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-plum-400">{label}</p>
                <p className="font-medium text-plum-900 group-hover:underline decoration-plum-200 underline-offset-4">{value}</p>
            </div>
        </a>
    )
}

function SocialButton({ icon, href, label }: { icon: React.ReactNode, href: string, label: string }) {
    return (
        <a href={href} aria-label={label} className="flex h-12 w-12 items-center justify-center rounded-full border border-plum-100 text-plum-600 hover:bg-plum-50 hover:text-plum-800 transition-colors">
            {icon}
        </a>
    )
}
