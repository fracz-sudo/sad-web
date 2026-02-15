import Hero from "@/components/Hero";
import CountdownBar from "@/components/CountdownBar";
import ProductGrid from "@/components/shop/ProductGrid";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Countdown Bars */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <CountdownBar
            targetDate="2026-06-15T08:00:00"
            label="Samosběr jahod"
            variant="strawberry"
            activeText="Samosběr jahod právě probíhá!"
          />
          <CountdownBar
            targetDate="2026-07-10T08:00:00"
            label="Samosběr česneku"
            variant="garlic"
            activeText="Samosběr česneku právě probíhá!"
          />
        </div>
      </section>

      {/* Product Grid (E-shop) */}
      <section id="eshop" className="scroll-mt-24">
        <ProductGrid />
      </section>
    </>
  );
}
