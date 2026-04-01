"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Edit, Search } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import ProgressBar from "@/components/ProgressBar";
import type { Job } from "@/types/job";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;

    const res = await fetch(`/api/jobs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setJobs(jobs.filter((j) => j.id !== id));
    }
  };

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.trackingCode.toLowerCase().includes(search.toLowerCase()) ||
      j.customer.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-concrete-light font-heading uppercase tracking-wider">
          Loading jobs...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="font-heading text-3xl font-bold text-cream uppercase">
          Job Management
        </h1>
        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-2 bg-rust hover:bg-rust-light text-cream font-heading font-bold uppercase tracking-wider px-4 py-2 text-sm transition-colors border border-rust-light shrink-0"
        >
          <Plus className="w-4 h-4" />
          New Job
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-concrete" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, tracking code, or customer..."
            className="w-full bg-charcoal-light border-2 border-charcoal-lighter text-cream pl-10 pr-4 py-3 font-body focus:border-rust focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-charcoal-light border-2 border-charcoal-lighter overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-charcoal-lighter">
              <th className="text-left p-3 font-heading text-xs text-concrete uppercase tracking-wider">
                Job
              </th>
              <th className="text-left p-3 font-heading text-xs text-concrete uppercase tracking-wider hidden sm:table-cell">
                Customer
              </th>
              <th className="text-left p-3 font-heading text-xs text-concrete uppercase tracking-wider">
                Status
              </th>
              <th className="text-left p-3 font-heading text-xs text-concrete uppercase tracking-wider hidden md:table-cell">
                Progress
              </th>
              <th className="text-right p-3 font-heading text-xs text-concrete uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal-lighter">
            {filtered.map((job) => (
              <tr
                key={job.id}
                className="hover:bg-charcoal/50 transition-colors"
              >
                <td className="p-3">
                  <div className="text-xs text-concrete font-heading uppercase tracking-wider">
                    {job.trackingCode}
                  </div>
                  <div className="text-sm text-cream font-heading font-bold uppercase truncate max-w-xs">
                    {job.title}
                  </div>
                </td>
                <td className="p-3 hidden sm:table-cell">
                  <div className="text-sm text-concrete-light">
                    {job.customer.name}
                  </div>
                </td>
                <td className="p-3">
                  <StatusBadge status={job.status} />
                </td>
                <td className="p-3 hidden md:table-cell">
                  <div className="w-28">
                    <ProgressBar progress={job.progress} size="small" />
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/jobs/${job.id}/edit`}
                      className="p-2 text-concrete-light hover:text-cream transition-colors"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => handleDelete(job.id, job.title)}
                      className="p-2 text-concrete-light hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center">
                  <p className="text-concrete-light font-heading uppercase tracking-wider text-sm">
                    {search ? "No jobs match your search." : "No jobs yet."}
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
