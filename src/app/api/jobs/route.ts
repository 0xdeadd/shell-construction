import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getJobs, saveJobs, generateTrackingCode } from "@/lib/jobs";

export async function GET() {
  const jobs = getJobs();
  return NextResponse.json(jobs);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const jobs = getJobs();

    const newJob = {
      id: uuidv4(),
      trackingCode: generateTrackingCode(),
      title: body.title,
      customer: {
        name: body.customer.name,
        email: body.customer.email || "",
        phone: body.customer.phone || "",
      },
      status: body.status || "quoted",
      progress: body.progress || 0,
      startDate: body.startDate || "",
      estimatedCompletion: body.estimatedCompletion || "",
      description: body.description || "",
      updates: [],
      photos: [],
      createdAt: new Date().toISOString().split("T")[0],
    };

    jobs.push(newJob);
    saveJobs(jobs);

    return NextResponse.json(newJob, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 }
    );
  }
}
