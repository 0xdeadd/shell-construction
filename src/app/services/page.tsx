import Link from "next/link";
import {
  Hammer,
  Building2,
  Store,
  CheckCircle,
  Phone,
  ChevronRight,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Shell Construction Inc",
  description:
    "Renovations, new construction, and commercial building services from Shell Construction Inc in Newnan, GA.",
};

const services = [
  {
    icon: Hammer,
    title: "Renovations",
    tagline: "Transform Your Space",
    description:
      "Whether it's a kitchen that needs a complete overhaul, a bathroom that deserves an upgrade, or a whole-house renovation, we bring old spaces back to life. Our renovation team combines decades of experience with an eye for detail that ensures every project exceeds expectations.",
    features: [
      "Kitchen remodels — cabinets, countertops, flooring, appliances",
      "Bathroom renovations — showers, tubs, vanities, tile work",
      "Basement finishing and conversions",
      "Whole-house renovations and additions",
      "Structural modifications and load-bearing wall removal",
      "Flooring, painting, and finish carpentry",
    ],
  },
  {
    icon: Building2,
    title: "New Construction",
    tagline: "Built From the Ground Up",
    description:
      "From foundation to rooftop, Shell Construction builds new structures that are designed to last. We work with you from the first blueprint to the final walkthrough, ensuring every detail meets our standards of quality. Our new construction projects are built with premium materials and expert craftsmanship.",
    features: [
      "Custom home construction",
      "Detached garages and workshops",
      "Accessory dwelling units (ADUs)",
      "Outdoor living spaces — decks, patios, pergolas",
      "Foundation work and concrete slabs",
      "Framing, roofing, and exterior finishing",
    ],
  },
  {
    icon: Store,
    title: "Commercial Building",
    tagline: "Professional Spaces, Built Right",
    description:
      "Commercial projects demand precision, efficiency, and an understanding of business needs. Shell Construction delivers on all fronts. From office buildouts to retail spaces, we work within your timeline and budget to create functional, professional environments that work for your business.",
    features: [
      "Office buildouts and tenant improvements",
      "Retail space construction and renovation",
      "Restaurant and hospitality builds",
      "Warehouse and industrial modifications",
      "ADA compliance and accessibility upgrades",
      "HVAC, electrical, and plumbing coordination",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal-light texture-concrete overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="inline-flex items-center gap-2 bg-rust/20 border border-rust rounded px-3 py-1.5 mb-4">
            <Hammer className="w-4 h-4 text-safety-yellow" />
            <span className="font-heading text-xs text-safety-yellow uppercase tracking-widest font-bold">
              What We Do
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream uppercase">
            Our <span className="text-rust">Services</span>
          </h1>
          <p className="text-concrete-light text-lg mt-4 max-w-2xl">
            From small repairs to major builds, we bring the same quality and
            dedication to every project.
          </p>
        </div>
        <div className="h-1 stripe-warning" />
      </section>

      {/* Services */}
      <section className="bg-charcoal py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-start ${
                  i % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-rust p-3 rounded">
                      <service.icon className="w-8 h-8 text-safety-yellow" />
                    </div>
                    <div>
                      <h2 className="font-heading text-3xl font-bold text-cream uppercase">
                        {service.title}
                      </h2>
                      <p className="text-rust font-heading uppercase tracking-wider text-sm">
                        {service.tagline}
                      </p>
                    </div>
                  </div>
                  <p className="text-concrete-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-rust hover:bg-rust-light text-cream font-heading font-bold uppercase tracking-wider px-6 py-3 transition-colors border border-rust-light"
                  >
                    Get a Quote <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div
                  className={`bg-charcoal-light border-2 border-charcoal-lighter p-6 sm:p-8 ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <h3 className="font-heading text-lg font-bold text-amber uppercase tracking-wider mb-4">
                    What&apos;s Included
                  </h3>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-rust shrink-0 mt-0.5" />
                        <span className="text-concrete-light text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-rust texture-concrete overflow-hidden border-t-4 border-rust-dark">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream uppercase mb-4">
            Let&apos;s Talk About Your Project
          </h2>
          <p className="text-cream/80 mb-8 max-w-xl mx-auto">
            Every project starts with a conversation. Tell us what you need, and
            we&apos;ll show you what&apos;s possible.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal-light text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 transition-colors border-2 border-charcoal-lighter"
            >
              Contact Us
            </Link>
            <a
              href="tel:4043285239"
              className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-rust-dark text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 transition-colors border-2 border-cream/30"
            >
              <Phone className="w-5 h-5" />
              (404) 328-5239
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
