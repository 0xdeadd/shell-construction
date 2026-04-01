"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
import ProgressBar from "@/components/ProgressBar";
import type { Job, JobStatus, JobUpdate } from "@/types/job";

export default function EditJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [newUpdate, setNewUpdate] = useState({ date: "", note: "" });

  useEffect(() => {
    fetch(`/api/jobs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => setJob(data))
      .catch(() => setError("Job not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;
    setSaving(true);
    setError("");

    try {
      const res = await fetch(`/api/jobs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job),
      });

      if (res.ok) {
        router.push("/admin/jobs");
      } else {
        setError("Failed to save. Please try again.");
      }
    } catch {
      setError("Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const addUpdate = () => {
    if (!job || !newUpdate.date || !newUpdate.note) return;
    const update: JobUpdate = { date: newUpdate.date, note: newUpdate.note };
    setJob({ ...job, updates: [...job.updates, update] });
    setNewUpdate({ date: "", note: "" });
  };

  const removeUpdate = (index: number) => {
    if (!job) return;
    setJob({
      ...job,
      updates: job.updates.filter((_, i) => i !== index),
    });
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center text-concrete-light font-heading uppercase tracking-wider">
        Loading job...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-red-400 font-heading uppercase tracking-wider">
          Job not found
        </p>
        <Link
          href="/admin/jobs"
          className="text-rust hover:text-rust-light mt-4 inline-block"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-2">
        <Link
          href="/admin/jobs"
          className="text-concrete-light hover:text-cream transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-heading text-3xl font-bold text-cream uppercase">
          Edit Job
        </h1>
      </div>
      <p className="text-sm text-concrete font-heading uppercase tracking-wider mb-6 ml-9">
        {job.trackingCode}
      </p>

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
              value={job.title}
              onChange={(e) => setJob({ ...job, title: e.target.value })}
              className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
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
                value={job.customer.name}
                onChange={(e) =>
                  setJob({
                    ...job,
                    customer: { ...job.customer, name: e.target.value },
                  })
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
                value={job.customer.email}
                onChange={(e) =>
                  setJob({
                    ...job,
                    customer: { ...job.customer, email: e.target.value },
                  })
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
                value={job.customer.phone}
                onChange={(e) =>
                  setJob({
                    ...job,
                    customer: { ...job.customer, phone: e.target.value },
                  })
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
              value={job.description}
              onChange={(e) =>
                setJob({ ...job, description: e.target.value })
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
                value={job.status}
                onChange={(e) =>
                  setJob({ ...job, status: e.target.value as JobStatus })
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
                value={job.startDate}
                onChange={(e) =>
                  setJob({ ...job, startDate: e.target.value })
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
                value={job.estimatedCompletion}
                onChange={(e) =>
                  setJob({ ...job, estimatedCompletion: e.target.value })
                }
                className="w-full bg-charcoal border-2 border-charcoal-lighter text-cream px-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-heading text-sm text-concrete-light uppercase tracking-wider mb-1.5">
              Progress: {job.progress}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={job.progress}
              onChange={(e) =>
                setJob({ ...job, progress: parseInt(e.target.value) })
              }
              className="w-full accent-rust"
            />
            <ProgressBar progress={job.progress} />
          </div>
        </div>

        {/* Timeline Updates */}
        <div className="bg-charcoal-light border-2 border-charcoal-lighter p-6 mt-6">
          <h2 className="font-heading text-lg font-bold text-amber uppercase tracking-wider mb-4">
            Timeline Updates
          </h2>

          <div className="space-y-3 mb-4">
            {job.updates.map((update, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-charcoal p-3 border border-charcoal-lighter"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-concrete font-heading uppercase tracking-wider">
                    {new Date(update.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-cream mt-0.5">{update.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeUpdate(i)}
                  className="text-concrete-light hover:text-red-400 transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {job.updates.length === 0 && (
              <p className="text-concrete text-sm text-center py-3">
                No updates yet.
              </p>
            )}
          </div>

          {/* Add Update */}
          <div className="border-t border-charcoal-lighter pt-4">
            <p className="font-heading text-sm text-concrete-light uppercase tracking-wider mb-2">
              Add Update
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="date"
                value={newUpdate.date}
                onChange={(e) =>
                  setNewUpdate({ ...newUpdate, date: e.target.value })
                }
                className="bg-charcoal border-2 border-charcoal-lighter text-cream px-3 py-2 text-sm font-body focus:border-rust focus:outline-none transition-colors sm:w-40"
              />
              <input
                type="text"
                placeholder="Update note..."
                value={newUpdate.note}
                onChange={(e) =>
                  setNewUpdate({ ...newUpdate, note: e.target.value })
                }
                className="flex-1 bg-charcoal border-2 border-charcoal-lighter text-cream px-3 py-2 text-sm font-body focus:border-rust focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={addUpdate}
                className="inline-flex items-center gap-1 bg-charcoal-lighter hover:bg-concrete-dark text-cream font-heading text-xs uppercase tracking-wider px-4 py-2 transition-colors shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Link
            href="/admin/jobs"
            className="inline-flex items-center gap-2 bg-charcoal-lighter hover:bg-concrete-dark text-cream font-heading font-bold uppercase tracking-wider px-6 py-3 transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-rust hover:bg-rust-light disabled:bg-concrete-dark text-cream font-heading font-bold uppercase tracking-wider px-6 py-3 transition-colors border border-rust-light disabled:border-concrete"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
