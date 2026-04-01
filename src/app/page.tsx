import Link from "next/link";
import {
  HardHat,
  Hammer,
  Building2,
  Store,
  ChevronRight,
  Shield,
  Clock,
  Award,
  Phone,
} from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-charcoal-light texture-concrete overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/90 via-charcoal-light/80 to-rust/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-rust/20 border border-rust rounded px-4 py-2 mb-6">
              <Award className="w-5 h-5 text-safety-yellow" />
              <span className="font-heading text-sm text-safety-yellow uppercase tracking-widest font-bold">
                25 Years of Excellence
              </span>
            </div>
            <h1 className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold text-cream uppercase leading-tight mb-6">
              Shell Built,
              <br />
              <span className="text-safety-yellow">Well Built.</span>
            </h1>
            <p className="text-lg sm:text-xl text-concrete-light mb-8 max-w-xl leading-relaxed">
              From kitchen remodels to commercial buildouts, Shell Construction
              delivers quality craftsmanship you can trust. Serving Coweta County
              and the greater Atlanta area since 2001.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-rust hover:bg-rust-light text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 text-lg transition-colors border-2 border-rust-light"
              >
                <Phone className="w-5 h-5" />
                Get a Free Quote
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-charcoal-lighter text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 text-lg transition-colors border-2 border-concrete-dark"
              >
                Our Services
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
        <div className="h-1 stripe-warning" />
      </section>

      {/* Services Overview */}
      <section className="bg-charcoal py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream uppercase">
              What We <span className="text-rust">Build</span>
            </h2>
            <div className="w-20 h-1 bg-rust mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Hammer,
                title: "Renovations",
                desc: "Transform your existing space with expert renovations. Kitchens, bathrooms, basements — we do it all with precision and care.",
              },
              {
                icon: Building2,
                title: "New Construction",
                desc: "From the ground up, we build homes and structures that stand the test of time. Quality materials, expert craftsmanship.",
              },
              {
                icon: Store,
                title: "Commercial",
                desc: "Office buildouts, retail spaces, and commercial buildings. We understand the demands of commercial construction.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="group bg-charcoal-light border-2 border-charcoal-lighter hover:border-rust p-8 transition-all duration-300"
              >
                <div className="bg-rust/10 border border-rust/30 p-4 rounded inline-block mb-4 group-hover:bg-rust/20 transition-colors">
                  <service.icon className="w-8 h-8 text-rust" />
                </div>
                <h3 className="font-heading text-xl font-bold text-cream uppercase tracking-wider mb-3">
                  {service.title}
                </h3>
                <p className="text-concrete-light text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-rust hover:text-rust-light font-heading uppercase tracking-wider transition-colors"
            >
              View All Services <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-charcoal-light texture-steel border-y-4 border-rust">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "25+", label: "Years Experience" },
              { num: "500+", label: "Projects Completed" },
              { num: "100%", label: "Commitment" },
              { num: "1", label: "Promise: Quality" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-4xl sm:text-5xl font-bold text-safety-yellow">
                  {stat.num}
                </div>
                <div className="font-heading text-sm text-concrete-light uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Your Job CTA */}
      <section className="bg-charcoal py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-charcoal-light border-2 border-charcoal-lighter p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="bg-safety-yellow/10 border border-safety-yellow/30 p-4 rounded">
                <HardHat className="w-10 h-10 text-safety-yellow" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-cream uppercase">
                  Track Your Project
                </h3>
                <p className="text-concrete-light text-sm mt-1">
                  Have a tracking code? Check your project&apos;s progress in
                  real time.
                </p>
              </div>
            </div>
            <Link
              href="/track"
              className="inline-flex items-center gap-2 bg-safety-yellow hover:bg-amber-light text-charcoal font-heading font-bold uppercase tracking-wider px-8 py-4 transition-colors shrink-0"
            >
              Track Now <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-rust texture-concrete overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="flex justify-center mb-4">
            <Shield className="w-12 h-12 text-safety-yellow" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream uppercase mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-cream/80 max-w-xl mx-auto mb-8">
            Whether it&apos;s a small renovation or a major commercial build, we
            bring the same dedication and quality to every job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-charcoal hover:bg-charcoal-light text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 text-lg transition-colors border-2 border-charcoal-lighter"
            >
              Contact Us Today
            </Link>
            <a
              href="tel:4043285239"
              className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-rust-dark text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 text-lg transition-colors border-2 border-cream/30"
            >
              <Phone className="w-5 h-5" />
              (404) 328-5239
            </a>
          </div>
          <div className="flex items-center justify-center gap-2 mt-6 text-cream/60 text-sm">
            <Clock className="w-4 h-4" />
            <span>Mon-Fri 7AM-6PM &bull; Sat by appointment</span>
          </div>
        </div>
      </section>
    </>
  );
}
