import Hero from "@/components/Hero";
import CountdownBar from "@/components/CountdownBar";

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

      {/* Placeholder for Product Teaser */}
      <section id="eshop" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-plum-100 bg-plum-50/50 p-12 text-center">
          <p className="font-serif text-2xl text-plum-400">
            E-shop — již brzy
          </p>
        </div>
      </section>

      {/* Placeholder for Our Story */}
      <section id="pribeh" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-garlic-200 bg-garlic-50 p-12 text-center">
          <p className="font-serif text-2xl text-garlic-600">
            Náš příběh — již brzy
          </p>
        </div>
      </section>
    </>
  );
}
