"use client";

import { useState } from "react";
import { Search, AlertCircle, Calendar, Clock } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import ProgressBar from "@/components/ProgressBar";
import type { Job } from "@/types/job";

export default function TrackPage() {
  const [code, setCode] = useState("");
  const [job, setJob] = useState<Job | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setError("");
    setJob(null);
    setSearched(true);

    try {
      const res = await fetch(
        `/api/jobs/track/${encodeURIComponent(code.trim())}`
      );
      if (res.ok) {
        const data = await res.json();
        setJob(data);
      } else {
        setError(
          "No project found with that tracking code. Please check and try again."
        );
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal-light texture-concrete overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="inline-flex items-center gap-2 bg-rust/20 border border-rust rounded px-3 py-1.5 mb-4">
            <Search className="w-4 h-4 text-safety-yellow" />
            <span className="font-heading text-xs text-safety-yellow uppercase tracking-widest font-bold">
              Project Tracker
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream uppercase">
            Track Your <span className="text-rust">Project</span>
          </h1>
          <p className="text-concrete-light text-lg mt-4 max-w-2xl">
            Enter your tracking code to see real-time updates on your
            construction project.
          </p>
        </div>
        <div className="h-1 stripe-warning" />
      </section>

      <section className="bg-charcoal py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Form */}
          <form onSubmit={handleSearch} className="mb-10">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="Enter tracking code (e.g. SHELL-2025-001)"
                className="flex-1 bg-charcoal-light border-2 border-charcoal-lighter text-cream px-4 py-4 font-heading text-lg tracking-wider focus:border-rust focus:outline-none transition-colors placeholder:text-concrete-dark uppercase"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-rust hover:bg-rust-light disabled:bg-concrete-dark text-cream font-heading font-bold uppercase tracking-wider px-8 py-4 transition-colors border-2 border-rust-light disabled:border-concrete shrink-0"
              >
                <Search className="w-5 h-5" />
                {loading ? "Searching..." : "Track"}
              </button>
            </div>
          </form>

          {/* Error */}
          {error && (
            <div className="bg-red-900/20 border-2 border-red-800 p-4 flex items-start gap-3 mb-8">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {/* Results */}
          {job && (
            <div className="space-y-6">
              {/* Job Header */}
              <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <p className="text-sm text-concrete-light font-heading uppercase tracking-wider">
                      {job.trackingCode}
                    </p>
                    <h2 className="font-heading text-2xl font-bold text-cream uppercase mt-1">
                      {job.title}
                    </h2>
                  </div>
                  <StatusBadge status={job.status} />
                </div>

                <p className="text-concrete-light text-sm leading-relaxed mb-6">
                  {job.description}
                </p>

                <ProgressBar progress={job.progress} size="large" />

                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-charcoal-lighter">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-rust" />
                    <div>
                      <p className="text-xs text-concrete uppercase font-heading tracking-wider">
                        Start Date
                      </p>
                      <p className="text-sm text-cream font-heading">
                        {new Date(job.startDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-rust" />
                    <div>
                      <p className="text-xs text-concrete uppercase font-heading tracking-wider">
                        Est. Completion
                      </p>
                      <p className="text-sm text-cream font-heading">
                        {new Date(
                          job.estimatedCompletion
                        ).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              {job.updates.length > 0 && (
                <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6 sm:p-8">
                  <h3 className="font-heading text-xl font-bold text-amber uppercase tracking-wider mb-6">
                    Project Timeline
                  </h3>
                  <div className="space-y-0">
                    {[...job.updates].reverse().map((update, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-3 h-3 rounded-full shrink-0 ${
                              i === 0 ? "bg-rust" : "bg-concrete-dark"
                            } border-2 ${
                              i === 0
                                ? "border-rust-light"
                                : "border-concrete"
                            }`}
                          />
                          {i < job.updates.length - 1 && (
                            <div className="w-0.5 flex-1 bg-charcoal-lighter min-h-8" />
                          )}
                        </div>
                        <div className="pb-6">
                          <p className="text-xs text-concrete font-heading uppercase tracking-wider">
                            {new Date(update.date).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </p>
                          <p className="text-sm text-cream mt-1">
                            {update.note}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Initial State */}
          {!searched && (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-charcoal-lighter mx-auto mb-4" />
              <p className="text-concrete-light font-heading uppercase tracking-wider">
                Enter your tracking code above to get started
              </p>
              <p className="text-concrete text-sm mt-2">
                Your tracking code was provided when your project was created
                (e.g., SHELL-2025-001)
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
