"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import type { JobStatus } from "@/types/job";

export default function NewJobPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    status: "quoted" as JobStatus,
    progress: 0,
    startDate: "",
    estimatedCompletion: "",
    description: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          customer: {
            name: form.customerName,
            email: form.customerEmail,
            phone: form.customerPhone,
          },
          status: form.status,
          progress: form.progress,
          startDate: form.startDate,
          estimatedCompletion: form.estimatedCompletion,
          description: form.description,
        }),
      });

      if (res.ok) {
        router.push("/admin/jobs");
      } else {
        setError("Failed to create job. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/admin/jobs"
          className="text-concrete-light hover:text-cream transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-heading text-3xl font-bold text-cream uppercase">
          New Job
        </h1>
      </div>

      {error && (
        <div className="bg-red-900/20 border border-red-800 p-3 mb-6 text-red-300 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6 space-y-5">
          <div>
            <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
              Job Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              placeholder="e.g. Kitchen Renovation - Smith Residence"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Customer Name *
              </label>
              <input
                type="text"
                required
                value={form.customerName}
                onChange={(e) =>
                  setForm({ ...form, customerName: e.target.value })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.customerEmail}
                onChange={(e) =>
                  setForm({ ...form, customerEmail: e.target.value })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Phone
              </label>
              <input
                type="tel"
                value={form.customerPhone}
                onChange={(e) =>
                  setForm({ ...form, customerPhone: e.target.value })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as JobStatus })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              >
                <option value="quoted">Quoted</option>
                <option value="scheduled">Scheduled</option>
                <option value="in-progress">In Progress</option>
                <option value="on-hold">On Hold</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Start Date
              </label>
              <input
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm({ ...form, startDate: e.target.value })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
                Est. Completion
              </label>
              <input
                type="date"
                value={form.estimatedCompletion}
                onChange={(e) =>
                  setForm({ ...form, estimatedCompletion: e.target.value })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
              Progress: {form.progress}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={form.progress}
              onChange={(e) =>
                setForm({ ...form, progress: parseInt(e.target.value) })
              }
              className="w-full accent-rust"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-rust hover:bg-rust-light disabled:bg-concrete-dark text-cream font-heading font-bold uppercase tracking-wider px-6 py-3 transition-colors border border-rust-light disabled:border-concrete"
          >
            <Save className="w-4 h-4" />
            {saving ? "Creating..." : "Create Job"}
          </button>
        </div>
      </form>
    </div>
  );
}
