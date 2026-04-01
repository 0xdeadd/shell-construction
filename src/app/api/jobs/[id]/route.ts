import { NextResponse } from "next/server";
import { getJobs, getJobById, saveJobs } from "@/lib/jobs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }
  return NextResponse.json(job);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const jobs = getJobs();
    const index = jobs.findIndex((j) => j.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    jobs[index] = {
      ...jobs[index],
      title: body.title ?? jobs[index].title,
      customer: body.customer ?? jobs[index].customer,
      status: body.status ?? jobs[index].status,
      progress: body.progress ?? jobs[index].progress,
      startDate: body.startDate ?? jobs[index].startDate,
      estimatedCompletion:
        body.estimatedCompletion ?? jobs[index].estimatedCompletion,
      description: body.description ?? jobs[index].description,
      updates: body.updates ?? jobs[index].updates,
      photos: body.photos ?? jobs[index].photos,
    };

    saveJobs(jobs);
    return NextResponse.json(jobs[index]);
  } catch {
    return NextResponse.json(
      { error: "Failed to update job" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const jobs = getJobs();
    const filtered = jobs.filter((j) => j.id !== id);

    if (filtered.length === jobs.length) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    saveJobs(filtered);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete job" },
      { status: 500 }
    );
  }
}
