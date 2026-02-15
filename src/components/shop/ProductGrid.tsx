import ProductCard from "@/components/shop/ProductCard";
import { products } from "@/data/products";

export default function ProductGrid() {
    return (
        <section id="eshop" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="mb-12 max-w-xl">
                <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-plum-400">
                    E-shop
                </span>
                <h2 className="font-serif text-4xl font-bold leading-tight text-plum-950 sm:text-5xl">
                    Z&nbsp;našeho sadu
                    <br />
                    <span className="text-plum-400">přímo k&nbsp;vám</span>
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-plum-600/80">
                    Vše vyrábíme ručně z&nbsp;ovoce z&nbsp;našeho sadu. Žádné konzervanty,
                    žádná přidaná chemie – jen čistá chuť přírody.
                </p>
            </div>

            {/* Product Grid: 1 col → 2 cols → 3 cols */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}
