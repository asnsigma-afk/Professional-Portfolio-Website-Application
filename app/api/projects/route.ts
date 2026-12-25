import { NextResponse } from "next/server";
import { projectsData } from "@/lib/data";

export async function GET() {
  return NextResponse.json(projectsData);
}

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
  // handle the data (e.g., save to DB, log, etc.)
  return NextResponse.json({ status: "success", received: data });
}
