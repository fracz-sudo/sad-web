export interface ProductVariant {
    id: string;
    size: string;
    price: number;
}

export interface Product {
    id: string;
    name: string;
    type: "jam" | "dried-fruit" | "juice";
    description: string;
    /** Lucide icon name for the placeholder card */
    iconName: "cherry" | "apple" | "grape" | "citrus" | "droplets";
    /** Optional image path */
    image?: string;
    /** OKLCH accent color class for the placeholder image block */
    accentBg: string;
    accentText: string;
    variants: ProductVariant[];
}

export const products: Product[] = [
    // ─── Povidla (Plum Butter) ───
    {
        id: "povidla",
        name: "Švestková povidla",
        type: "jam",
        description:
            "Tradiční domácí povidla ze švestek z našeho sadu. Bez přidaného cukru, jen čistá chuť ovoce.",
        iconName: "cherry",
        image: "/assets/products/povidla-final.png",
        accentBg: "bg-plum-600",
        accentText: "text-plum-100",
        variants: [
            { id: "povidla-500", size: "500 g", price: 169 },
            { id: "povidla-810", size: "810 g", price: 249 },
        ],
    },

    // ─── Sušené ovoce – Jablka ───
    {
        id: "susena-jablka",
        name: "Sušená jablka",
        type: "dried-fruit",
        description:
            "Křupavé plátky sušených jablek. Skvělá svačinka plná vitamínů, bez konzervantů.",
        iconName: "apple",
        accentBg: "bg-strawberry-400",
        accentText: "text-strawberry-50",
        variants: [
            { id: "jablka-100", size: "100 g", price: 89 },
            { id: "jablka-150", size: "150 g", price: 119 },
        ],
    },

    // ─── Sušené ovoce – Hrušky ───
    {
        id: "susene-hrusky",
        name: "Sušené hrušky",
        type: "dried-fruit",
        description:
            "Jemně sušené hrušky s přirozenou sladkostí. Ideální do müsli nebo jako zdravá pochoutka.",
        iconName: "citrus",
        image: "/assets/products/hrusky2.png",
        accentBg: "bg-garlic-400",
        accentText: "text-garlic-600",
        variants: [
            { id: "hrusky-100", size: "100 g", price: 99 },
            { id: "hrusky-150", size: "150 g", price: 139 },
        ],
    },

    // ─── Sušené ovoce – Švestky ───
    {
        id: "susene-svestky",
        name: "Sušené švestky",
        type: "dried-fruit",
        description:
            "Měkké sušené švestky plné chuti. Výborné samotné i jako přísada do pečení.",
        iconName: "grape",
        accentBg: "bg-plum-500",
        accentText: "text-plum-50",
        variants: [
            { id: "svestky-100", size: "100 g", price: 79 },
            { id: "svestky-150", size: "150 g", price: 109 },
        ],
    },

    // ─── Jablečný mošt ───
    {
        id: "most",
        name: "Jablečný mošt",
        type: "juice",
        description:
            "Čerstvý jablečný mošt z našich jabloní. 100% přírodní, pasterizovaný, ve skleněné lahvi.",
        iconName: "droplets",
        accentBg: "bg-garlic-300",
        accentText: "text-garlic-600",
        variants: [{ id: "most-075", size: "0,75 l", price: 79 }],
    },
];
