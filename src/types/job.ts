export interface JobUpdate {
  date: string;
  note: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
}

export type JobStatus = "quoted" | "scheduled" | "in-progress" | "on-hold" | "completed";

export interface Job {
  id: string;
  trackingCode: string;
  title: string;
  customer: Customer;
  status: JobStatus;
  progress: number;
  startDate: string;
  estimatedCompletion: string;
  description: string;
  updates: JobUpdate[];
  photos: string[];
  createdAt: string;
}

export interface JobsData {
  jobs: Job[];
}
