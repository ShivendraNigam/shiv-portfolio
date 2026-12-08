import "server-only";
import { localRepo } from "./local";
import { supabaseRepo } from "./supabase";
import { seedProjects } from "@/lib/seed/projects";
import type { Project, Repository } from "./types";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
);

/** One switch for the whole app: Supabase when keys exist, local JSON otherwise. */
export const db: Repository = isSupabaseConfigured ? supabaseRepo : localRepo;

/** Projects with a safe fallback, so the site never renders empty. */
export async function getProjects(): Promise<Project[]> {
  try {
    const rows = await db.getProjects();
    return rows.length ? rows : seedProjects;
  } catch (err) {
    console.error("[projects] falling back to seed data:", err);
    return seedProjects;
  }
}

export type { Project, Inquiry, InquiryStatus } from "./types";
