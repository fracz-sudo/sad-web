import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Leaf, Clock, MapPin } from "lucide-react";

export const metadata: Metadata = {
    title: "Blog ze sadu | Švestkový Sad",
    description: "Novinky, recepty a zajímavosti ze života našeho rodinného sadu.",
};

const articles = [
    {
        slug: "vyroba-povidel",
        title: "Tradiční výroba povidel",
        excerpt: "Jak vaříme naše povidla v měděném kotli? Proč je důležité nechat slupky? Nahlédněte pod pokličku našeho procesu.",
        icon: <Clock className="w-6 h-6 text-plum-600" />,
        color: "bg-plum-100",
        date: "Září 2025"
    },
    {
        slug: "biodiverzita",
        title: "Život a biodiverzita v sadu",
        excerpt: "Náš sad není jen o stromech. Je to domov pro včely, ptáky a užitečný hmyz. Podívejte se, jak podporujeme ekologii.",
        icon: <Leaf className="w-6 h-6 text-green-600" />,
        color: "bg-green-100",
        date: "Duben 2025"
    },
    {
        slug: "samosber-jahod",
        title: "Samosběr jahod: Jak na to",
        excerpt: "Chystáte se k nám na jahody? Připravili jsme pro vás průvodce, jak si odnést ty nejlepší plody a užít si den.",
        icon: <MapPin className="w-6 h-6 text-red-600" />,
        color: "bg-red-100",
        date: "Červen 2025"
    }
];

export default function BlogIndex() {
    return (
        <main className="min-h-screen bg-cream py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-plum-900 sm:text-4xl font-serif">Blog ze sadu</h2>
                    <p className="mt-4 text-lg leading-8 text-plum-600">
                        Příběhy, rady a zajímavosti přímo z Jindřichova.
                    </p>
                </div>

                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {articles.map((post) => (
                        <article key={post.slug} className="flex max-w-xl flex-col items-start justify-between bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-x-4 text-xs">
                                <time dateTime="2025-09-01" className="text-gray-500">
                                    {post.date}
                                </time>
                                <span className={`relative z-10 rounded-full ${post.color} px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100`}>
                                    Článek
                                </span>
                            </div>
                            <div className="group relative">
                                <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-plum-600 font-serif">
                                    <Link href={`/blog/${post.slug}`}>
                                        <span className="absolute inset-0" />
                                        {post.title}
                                    </Link>
                                </h3>
                                <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                                    {post.excerpt}
                                </p>
                            </div>
                            <div className="relative mt-8 flex items-center gap-x-4">
                                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${post.color}`}>
                                    {post.icon}
                                </div>
                                <div className="text-sm leading-6">
                                    <p className="font-semibold text-gray-900">
                                        <span className="absolute inset-0" />
                                        Rodina Sadových
                                    </p>
                                    <p className="text-gray-600">Sadaři</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </main>
    );
}
