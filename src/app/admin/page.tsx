"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Clock,
  CheckCircle,
  CalendarCheck,
  PauseCircle,
  FileText,
  Plus,
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import ProgressBar from "@/components/ProgressBar";
import type { Job } from "@/types/job";

export default function AdminDashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .finally(() => setLoading(false));
  }, []);

  const stats = {
    total: jobs.length,
    inProgress: jobs.filter((j) => j.status === "in-progress").length,
    completed: jobs.filter((j) => j.status === "completed").length,
    scheduled: jobs.filter((j) => j.status === "scheduled").length,
    quoted: jobs.filter((j) => j.status === "quoted").length,
    onHold: jobs.filter((j) => j.status === "on-hold").length,
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center text-concrete-light font-heading uppercase tracking-wider">
          Loading dashboard...
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold text-cream uppercase">
          Dashboard
        </h1>
        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-2 bg-rust hover:bg-rust-light text-cream font-heading font-bold uppercase tracking-wider px-4 py-2 text-sm transition-colors border border-rust-light"
        >
          <Plus className="w-4 h-4" />
          New Job
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {[
          {
            label: "Total Jobs",
            value: stats.total,
            icon: Briefcase,
            color: "text-cream",
          },
          {
            label: "In Progress",
            value: stats.inProgress,
            icon: Clock,
            color: "text-rust-light",
          },
          {
            label: "Completed",
            value: stats.completed,
            icon: CheckCircle,
            color: "text-green-400",
          },
          {
            label: "Scheduled",
            value: stats.scheduled,
            icon: CalendarCheck,
            color: "text-amber-light",
          },
          {
            label: "Quoted",
            value: stats.quoted,
            icon: FileText,
            color: "text-concrete-light",
          },
          {
            label: "On Hold",
            value: stats.onHold,
            icon: PauseCircle,
            color: "text-safety-yellow",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-charcoal-light border border-charcoal-lighter p-4"
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <div className={`font-heading text-2xl font-bold ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-xs text-concrete font-heading uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Jobs */}
      <div className="bg-charcoal-light border-2 border-charcoal-lighter">
        <div className="p-4 border-b border-charcoal-lighter">
          <h2 className="font-heading text-lg font-bold text-cream uppercase tracking-wider">
            All Jobs
          </h2>
        </div>
        <div className="divide-y divide-charcoal-lighter">
          {jobs.map((job) => (
            <div key={job.id} className="p-4 hover:bg-charcoal/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-concrete font-heading uppercase tracking-wider">
                      {job.trackingCode}
                    </span>
                    <StatusBadge status={job.status} />
                  </div>
                  <h3 className="font-heading text-sm font-bold text-cream uppercase truncate">
                    {job.title}
                  </h3>
                  <p className="text-xs text-concrete-light mt-0.5">
                    {job.customer.name} &bull; Started{" "}
                    {new Date(job.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="w-32">
                    <ProgressBar progress={job.progress} size="small" />
                  </div>
                  <Link
                    href={`/admin/jobs/${job.id}/edit`}
                    className="text-xs font-heading uppercase tracking-wider text-rust hover:text-rust-light transition-colors"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            </div>
          ))}
          {jobs.length === 0 && (
            <div className="p-8 text-center">
              <p className="text-concrete-light font-heading uppercase tracking-wider text-sm">
                No jobs yet.{" "}
                <Link href="/admin/jobs/new" className="text-rust hover:text-rust-light">
                  Create one
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
