import {
  Award,
  Shield,
  Users,
  Wrench,
  GraduationCap,
  Clock,
  Target,
  Hammer,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Shell Construction Inc",
  description:
    "Learn about Shell Construction Inc — 25 years of trusted construction in Newnan, GA. Founded by Simon Shell.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal-light texture-concrete overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="inline-flex items-center gap-2 bg-rust/20 border border-rust rounded px-3 py-1.5 mb-4">
            <Award className="w-4 h-4 text-safety-yellow" />
            <span className="font-heading text-xs text-safety-yellow uppercase tracking-widest font-bold">
              Our Story
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream uppercase">
            About <span className="text-rust">Shell Construction</span>
          </h1>
          <p className="text-concrete-light text-lg mt-4 max-w-2xl">
            A quarter century of building trust, one project at a time.
          </p>
        </div>
        <div className="h-1 stripe-warning" />
      </section>

      {/* Company Story */}
      <section className="bg-charcoal py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl font-bold text-cream uppercase mb-6">
                Built on <span className="text-rust">Hard Work</span> &amp;
                Integrity
              </h2>
              <div className="space-y-4 text-concrete-light leading-relaxed">
                <p>
                  Shell Construction Inc was founded in 2001 by Simon Shell with
                  a simple mission: deliver quality construction work that stands
                  the test of time. What started as a one-man operation has grown
                  into one of Newnan&apos;s most trusted construction companies.
                </p>
                <p>
                  With over 25 years of experience in the industry, Simon brings
                  hands-on expertise to every project. A graduate of the
                  University of West Georgia and West Georgia Tech, he combines
                  formal education with real-world construction knowledge that
                  only comes from decades of boots-on-the-ground experience.
                </p>
                <p>
                  From residential renovations to full commercial buildouts,
                  Shell Construction has earned its reputation through consistent
                  quality, honest communication, and a commitment to doing
                  things right the first time.
                </p>
              </div>
            </div>

            <div className="bg-charcoal-light border-2 border-charcoal-lighter p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-rust p-3 rounded">
                  <Hammer className="w-8 h-8 text-safety-yellow" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-cream uppercase">
                    Simon Shell
                  </h3>
                  <p className="text-rust font-heading uppercase tracking-wider text-sm">
                    Owner &amp; Founder
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  {
                    icon: Clock,
                    text: "25+ years in construction",
                  },
                  {
                    icon: GraduationCap,
                    text: "University of West GA / West GA Tech",
                  },
                  {
                    icon: Target,
                    text: "Hands-on approach to every project",
                  },
                  {
                    icon: Shield,
                    text: "Licensed & insured in Georgia",
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-amber shrink-0" />
                    <span className="text-concrete-light text-sm">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-charcoal-light texture-steel border-y-4 border-rust">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-cream uppercase">
              Our <span className="text-safety-yellow">Values</span>
            </h2>
            <div className="w-20 h-1 bg-rust mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Integrity",
                desc: "Honest pricing, transparent communication, and no surprises. We stand behind every job.",
              },
              {
                icon: Wrench,
                title: "Craftsmanship",
                desc: "Every cut, every joint, every finish — done right. Quality isn't negotiable.",
              },
              {
                icon: Users,
                title: "Relationships",
                desc: "We treat every client like a neighbor. Most of our work comes from referrals and repeat customers.",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "25 years of raising the bar. We're never satisfied with 'good enough.'",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-charcoal border-2 border-charcoal-lighter p-6 text-center"
              >
                <div className="inline-flex items-center justify-center bg-rust/10 border border-rust/30 p-3 rounded mb-4">
                  <value.icon className="w-7 h-7 text-rust" />
                </div>
                <h3 className="font-heading text-lg font-bold text-cream uppercase tracking-wider mb-2">
                  {value.title}
                </h3>
                <p className="text-concrete-light text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-charcoal py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-cream uppercase">
              25 Years of <span className="text-rust">Building</span>
            </h2>
          </div>

          <div className="space-y-0">
            {[
              {
                year: "2001",
                event: "Shell Construction Inc founded by Simon Shell in Newnan, GA",
              },
              {
                year: "2005",
                event: "Expanded into commercial construction and office buildouts",
              },
              {
                year: "2010",
                event: "Completed 100th residential renovation project",
              },
              {
                year: "2015",
                event: "Became one of Coweta County's top-rated construction firms",
              },
              {
                year: "2020",
                event: "Adapted and thrived through challenging times, never missing a deadline",
              },
              {
                year: "2025",
                event: "Celebrating 25 years of trusted construction excellence",
              },
            ].map((item, i) => (
              <div key={item.year} className="flex gap-4 sm:gap-6">
                <div className="flex flex-col items-center">
                  <div className="bg-rust text-cream font-heading font-bold text-sm px-3 py-1.5 rounded">
                    {item.year}
                  </div>
                  {i < 5 && (
                    <div className="w-0.5 h-12 bg-charcoal-lighter" />
                  )}
                </div>
                <div className="pb-6">
                  <p className="text-concrete-light text-sm leading-relaxed pt-1">
                    {item.event}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
