import { NextResponse } from "next/server";
import { getProjects } from "@/lib/db";

export const revalidate = 60;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  let projects = await getProjects();
  if (category) projects = projects.filter((p) => p.category === category);
  if (featured === "true") projects = projects.filter((p) => p.featured);
  return NextResponse.json({ projects });
}
