import Link from "next/link";
import { HardHat, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal-light border-t-4 border-rust">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-rust p-2 rounded">
                <HardHat className="w-6 h-6 text-safety-yellow" />
              </div>
              <span className="font-heading text-xl font-bold text-cream uppercase">
                Shell Construction
              </span>
            </div>
            <p className="text-concrete-light text-sm leading-relaxed">
              Building Newnan&apos;s future since 2001. Over 25 years of trusted
              construction experience in renovations, new construction, and
              commercial building.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-amber uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/contact", label: "Contact" },
                { href: "/track", label: "Track Your Job" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-concrete-light hover:text-safety-yellow text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-amber uppercase tracking-wider mb-4">
              Contact Info
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rust shrink-0 mt-0.5" />
                <span className="text-concrete-light text-sm">
                  177 N Alexander Creek Rd
                  <br />
                  Newnan, GA 30263
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-rust shrink-0" />
                <a
                  href="tel:4043285239"
                  className="text-concrete-light hover:text-safety-yellow text-sm transition-colors"
                >
                  (404) 328-5239
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-rust shrink-0" />
                <a
                  href="mailto:shellco177@gmail.com"
                  className="text-concrete-light hover:text-safety-yellow text-sm transition-colors"
                >
                  shellco177@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-charcoal-lighter text-center">
          <p className="text-concrete text-xs uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Shell Construction Inc. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
