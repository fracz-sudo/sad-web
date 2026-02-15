import StoryHero from "@/components/story/StoryHero";
import EditorialSection from "@/components/story/EditorialSection";
import VarietyGrid from "@/components/story/VarietyGrid";
import ProcessTimeline from "@/components/story/ProcessTimeline";
import EcologyHighlight from "@/components/story/EcologyHighlight";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Náš příběh | Švestkový Sad",
    description:
        "Příběh rodinného sadu v Jindřichově. Jak jsme proměnili pole v sad, proč pěstujeme Toptaste a jak vaříme povidla v měděném kotli.",
};

export default function StoryPage() {
    return (
        <main className="min-h-screen bg-cream">
            <StoryHero />

            {/* Intro Section - The Beginning */}
            <EditorialSection
                title="Jak to celé začalo"
                badge="Historie"
                imageSrc="/assets/original/vysadba-2015.png"
                imageAlt="Výsadba sadu v roce 2015"
                orientation="right"
            >

                <p>
                    Vybrali jsme lokalitu na <strong>jižním svahu</strong> v nadmořské výšce 460
                    m.n.m., která je díky 500metrové izolaci od ostatních zahrad chráněna
                    před virem Šarka. Půda je zde písčitohlinitá (kambizem), což našim
                    stromům svědčí.
                </p>
            </EditorialSection>

            {/* Ecology Section */}
            <EcologyHighlight />

            {/* Varieties Grid */}
            <VarietyGrid />

            {/* Process Timeline */}
            <ProcessTimeline />

            {/* Closing Statement */}
            <div className="bg-plum-950 py-24 text-center text-white">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">Proč nakupovat u nás?</h2>
                    <p className="text-lg text-plum-100 mb-10 leading-relaxed">
                        Koupí našich produktů chráníte sad, který zadržuje vodu v krajině.
                        Víte, že tato švestka vyrostla na jižním svahu v Jindřichově, ne "někde v EU".
                        Žádná chemie. Žádné náhražky. Jen poctivá práce.
                    </p>
                    <a href="/#eshop" className="inline-block bg-harvest-500 hover:bg-harvest-600 text-white font-bold py-4 px-10 rounded-xl transition-colors shadow-lg shadow-harvest-500/30">
                        Ochutnat naše produkty
                    </a>
                </div>
            </div>
        </main>
    );
}
