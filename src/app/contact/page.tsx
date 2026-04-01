"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal-light texture-concrete overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="inline-flex items-center gap-2 bg-rust/20 border border-rust rounded px-3 py-1.5 mb-4">
            <Phone className="w-4 h-4 text-safety-yellow" />
            <span className="font-heading text-xs text-safety-yellow uppercase tracking-widest font-bold">
              Get In Touch
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream uppercase">
            Contact <span className="text-rust">Us</span>
          </h1>
          <p className="text-concrete-light text-lg mt-4 max-w-2xl">
            Ready to start your project? Reach out and let&apos;s talk.
          </p>
        </div>
        <div className="h-1 stripe-warning" />
      </section>

      <section className="bg-charcoal py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-cream uppercase mb-6">
                Send Us a Message
              </h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center bg-green-900/30 border border-green-600 p-4 rounded-full mb-4">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-cream uppercase mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-concrete-light">
                    Thanks for reaching out. We&apos;ll get back to you within
                    24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-rust hover:bg-rust-light text-cream font-heading font-bold uppercase tracking-wider px-6 py-4 transition-colors border-2 border-rust-light"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6">
                <h3 className="font-heading text-lg font-bold text-amber uppercase tracking-wider mb-4">
                  Contact Information
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="bg-rust/10 border border-rust/30 p-2.5 rounded shrink-0">
                      <MapPin className="w-5 h-5 text-rust" />
                    </div>
                    <div>
                      <p className="font-heading text-sm text-cream uppercase tracking-wider font-bold">
                        Address
                      </p>
                      <p className="text-concrete-light text-sm mt-0.5">
                        177 N Alexander Creek Rd
                        <br />
                        Newnan, GA 30263
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-rust/10 border border-rust/30 p-2.5 rounded shrink-0">
                      <Phone className="w-5 h-5 text-rust" />
                    </div>
                    <div>
                      <p className="font-heading text-sm text-cream uppercase tracking-wider font-bold">
                        Phone
                      </p>
                      <a
                        href="tel:4043285239"
                        className="text-concrete-light hover:text-safety-yellow text-sm transition-colors mt-0.5 block"
                      >
                        (404) 328-5239
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-rust/10 border border-rust/30 p-2.5 rounded shrink-0">
                      <Mail className="w-5 h-5 text-rust" />
                    </div>
                    <div>
                      <p className="font-heading text-sm text-cream uppercase tracking-wider font-bold">
                        Email
                      </p>
                      <a
                        href="mailto:shellco177@gmail.com"
                        className="text-concrete-light hover:text-safety-yellow text-sm transition-colors mt-0.5 block"
                      >
                        shellco177@gmail.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-rust/10 border border-rust/30 p-2.5 rounded shrink-0">
                      <Clock className="w-5 h-5 text-rust" />
                    </div>
                    <div>
                      <p className="font-heading text-sm text-cream uppercase tracking-wider font-bold">
                        Hours
                      </p>
                      <p className="text-concrete-light text-sm mt-0.5">
                        Mon–Fri: 7:00 AM – 6:00 PM
                        <br />
                        Sat: By appointment
                        <br />
                        Sun: Closed
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map Placeholder */}
              <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6">
                <h3 className="font-heading text-lg font-bold text-amber uppercase tracking-wider mb-4">
                  Our Location
                </h3>
                <div className="aspect-video bg-charcoal border-2 border-charcoal-lighter flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-10 h-10 text-rust mx-auto mb-2" />
                    <p className="text-concrete-light text-sm">
                      177 N Alexander Creek Rd
                    </p>
                    <p className="text-concrete-light text-sm">
                      Newnan, GA 30263
                    </p>
                    <a
                      href="https://maps.google.com/?q=177+N+Alexander+Creek+Rd+Newnan+GA+30263"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-rust hover:text-rust-light text-sm font-heading uppercase tracking-wider transition-colors"
                    >
                      Open in Google Maps &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
