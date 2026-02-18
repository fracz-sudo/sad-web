import EcologyHighlight from "@/components/story/EcologyHighlight";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Život a biodiverzita | Blog Švestkový Sad",
    description: "Proč je pro nás ekologie důležitá a kdo všechno v našem sadu bydlí.",
};

export default function BiodiverzitaPage() {
    return (
        <main className="min-h-screen bg-cream pt-24">
            <div className="mx-auto max-w-3xl px-6 text-center mb-12">
                <span className="inline-block py-1 px-3 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-4">
                    Ekologie
                </span>
                <h1 className="text-4xl font-bold font-serif text-plum-950 mb-6">
                    Život a biodiverzita v sadu
                </h1>
                <p className="text-lg text-plum-800 leading-relaxed">
                    Zdravý sad není jen o stromech. Je to složitý ekosystém, kde má každý prvek své místo.
                </p>
            </div>

            {/* Reuse existing EcologyHighlight component */}
            <EcologyHighlight />

            <div className="max-w-3xl mx-auto px-6 py-12">
                <a href="/blog" className="text-plum-600 hover:text-plum-800 font-medium flex items-center gap-2">
                    ← Zpět na blog
                </a>
            </div>
        </main>
    );
}
