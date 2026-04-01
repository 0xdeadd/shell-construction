import type { JobStatus } from "@/types/job";

const statusConfig: Record<
  JobStatus,
  { label: string; bg: string; text: string; border: string }
> = {
  quoted: {
    label: "Quoted",
    bg: "bg-concrete-dark",
    text: "text-cream",
    border: "border-concrete",
  },
  scheduled: {
    label: "Scheduled",
    bg: "bg-amber/20",
    text: "text-amber-light",
    border: "border-amber",
  },
  "in-progress": {
    label: "In Progress",
    bg: "bg-rust/20",
    text: "text-rust-light",
    border: "border-rust",
  },
  "on-hold": {
    label: "On Hold",
    bg: "bg-safety-yellow/20",
    text: "text-safety-yellow",
    border: "border-safety-yellow",
  },
  completed: {
    label: "Completed",
    bg: "bg-green-900/30",
    text: "text-green-400",
    border: "border-green-600",
  },
};

export default function StatusBadge({ status }: { status: JobStatus }) {
  const config = statusConfig[status];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded border ${config.bg} ${config.text} ${config.border} text-xs font-heading uppercase tracking-wider font-bold`}
    >
      {config.label}
    </span>
  );
}
