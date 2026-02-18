import ProcessTimeline from "@/components/story/ProcessTimeline";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Tradiční výroba povidel | Blog Švestkový Sad",
    description: "Jak se vaří pravá povidla? Přečtěte si o našem tradičním postupu.",
};

export default function PovidlaPage() {
    return (
        <main className="min-h-screen bg-cream pt-24">
            <div className="mx-auto max-w-3xl px-6 text-center mb-12">
                <span className="inline-block py-1 px-3 rounded-full bg-plum-100 text-plum-700 text-sm font-semibold mb-4">
                    Výroba
                </span>
                <h1 className="text-4xl font-bold font-serif text-plum-950 mb-6">
                    Tradiční výroba povidel
                </h1>
                <p className="text-lg text-plum-800 leading-relaxed">
                    Nic se nedá uspěchat. Pravá povidla potřebují čas, správnou teplotu a spoustu míchání.
                    Tady je náš osvědčený postup, který děláme už po generace.
                </p>
            </div>

            {/* Reuse existing ProcessTimeline component */}
            <ProcessTimeline />

            <div className="max-w-3xl mx-auto px-6 py-12">
                <a href="/blog" className="text-plum-600 hover:text-plum-800 font-medium flex items-center gap-2">
                    ← Zpět na blog
                </a>
            </div>
        </main>
    );
}
