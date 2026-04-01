import fs from "fs";
import path from "path";
import { Job, JobsData } from "@/types/job";

const DATA_FILE = path.join(process.cwd(), "data", "jobs.json");

export function getJobs(): Job[] {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  const parsed: JobsData = JSON.parse(data);
  return parsed.jobs;
}

export function getJobById(id: string): Job | undefined {
  return getJobs().find((job) => job.id === id);
}

export function getJobByTrackingCode(code: string): Job | undefined {
  return getJobs().find(
    (job) => job.trackingCode.toLowerCase() === code.toLowerCase()
  );
}

export function saveJobs(jobs: Job[]): void {
  const data: JobsData = { jobs };
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export function generateTrackingCode(): string {
  const jobs = getJobs();
  const year = new Date().getFullYear();
  const existingCodes = jobs
    .map((j) => j.trackingCode)
    .filter((c) => c.startsWith(`SHELL-${year}-`))
    .map((c) => parseInt(c.split("-")[2]))
    .filter((n) => !isNaN(n));

  const nextNum =
    existingCodes.length > 0 ? Math.max(...existingCodes) + 1 : 1;
  return `SHELL-${year}-${String(nextNum).padStart(3, "0")}`;
}
