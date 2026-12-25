import { NextResponse } from "next/server";
import { projectsData } from "@/lib/data";

export async function GET() {
  return NextResponse.json(projectsData);
}

export async function POST(request: Request) {
  const data = await request.json();
  // handle the data (e.g., save to DB, log, etc.)
  return NextResponse.json({ status: "success", received: data });
}
