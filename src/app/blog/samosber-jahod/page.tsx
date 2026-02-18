import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Samosběr jahod | Blog Švestkový Sad",
    description: "Informace o samosběru jahod.",
};

export default function JahodyPage() {
    return (
        <main className="min-h-screen bg-cream pt-32 pb-24">
            <div className="mx-auto max-w-3xl px-6">
                <span className="inline-block py-1 px-3 rounded-full bg-red-100 text-red-700 text-sm font-semibold mb-4">
                    Události
                </span>
                <h1 className="text-4xl font-bold font-serif text-plum-950 mb-6">
                    Samosběr jahod: Jak na to
                </h1>
                <div className="prose prose-lg text-gray-700">
                    <p>
                        Připravujeme pro vás podrobné informace o samosběru pro letošní sezónu.
                        Sledujte tuto stránku pro aktuality.
                    </p>
                    <p>
                        Obvykle začínáme v červnu, záleží na počasí. Těšíme se na vás!
                    </p>
                </div>

                <div className="mt-12">
                    <a href="/blog" className="text-plum-600 hover:text-plum-800 font-medium flex items-center gap-2">
                        ← Zpět na blog
                    </a>
                </div>
            </div>
        </main>
    );
}
