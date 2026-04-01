import { NextResponse } from "next/server";
import { getJobByTrackingCode } from "@/lib/jobs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const job = getJobByTrackingCode(code);

  if (!job) {
    return NextResponse.json(
      { error: "Job not found" },
      { status: 404 }
    );
  }

  // Return public-safe data (exclude customer email/phone for privacy)
  return NextResponse.json({
    id: job.id,
    trackingCode: job.trackingCode,
    title: job.title,
    status: job.status,
    progress: job.progress,
    startDate: job.startDate,
    estimatedCompletion: job.estimatedCompletion,
    description: job.description,
    updates: job.updates,
    photos: job.photos,
  });
}
