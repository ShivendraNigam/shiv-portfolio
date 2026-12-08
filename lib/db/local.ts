import "server-only";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { seedProjects } from "@/lib/seed/projects";
import type { Inquiry, InquiryStatus, NewInquiry, Repository } from "./types";

/**
 * Local fallback store — writes inquiries to /.data/inquiries.json.
 * Good for local dev. On serverless hosts (Vercel) the filesystem is read-only,
 * so connect Supabase before going live.
 */
const DATA_DIR = path.join(process.cwd(), ".data");
const INQUIRIES = path.join(DATA_DIR, "inquiries.json");

async function readInquiries(): Promise<Inquiry[]> {
  try {
    return JSON.parse(await fs.readFile(INQUIRIES, "utf8")) as Inquiry[];
  } catch {
    return [];
  }
}

async function writeInquiries(list: Inquiry[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(INQUIRIES, JSON.stringify(list, null, 2), "utf8");
}

export const localRepo: Repository = {
  kind: "local",

  async getProjects() {
    return seedProjects.filter((p) => p.published).sort((a, b) => a.sort_order - b.sort_order);
  },

  async createInquiry(input: NewInquiry) {
    const row: Inquiry = {
      ...input,
      id: crypto.randomUUID(),
      status: "new",
      created_at: new Date().toISOString(),
    };
    try {
      const list = await readInquiries();
      list.unshift(row);
      await writeInquiries(list);
    } catch (err) {
      // Read-only FS (e.g. serverless) — log so nothing is silently lost.
      console.warn("[inquiry] could not write local store, logging instead:", row, err);
    }
    return row;
  },

  async listInquiries() {
    return readInquiries();
  },

  async updateInquiryStatus(id: string, status: InquiryStatus) {
    const list = await readInquiries();
    const row = list.find((r) => r.id === id);
    if (row) {
      row.status = status;
      await writeInquiries(list);
    }
  },
};
