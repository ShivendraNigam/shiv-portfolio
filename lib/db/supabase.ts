import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Inquiry, InquiryStatus, NewInquiry, Project, Repository } from "./types";

let client: SupabaseClient | null = null;

/** Server-side client using the service role key (bypasses RLS). Never import in client code. */
function getClient(): SupabaseClient {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}

export const supabaseRepo: Repository = {
  kind: "supabase",

  async getProjects() {
    const { data, error } = await getClient()
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Project[];
  },

  async createInquiry(input: NewInquiry) {
    const { data, error } = await getClient().from("inquiries").insert(input).select().single();
    if (error) throw error;
    return data as Inquiry;
  },

  async listInquiries() {
    const { data, error } = await getClient()
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw error;
    return (data ?? []) as Inquiry[];
  },

  async updateInquiryStatus(id: string, status: InquiryStatus) {
    const { error } = await getClient().from("inquiries").update({ status }).eq("id", id);
    if (error) throw error;
  },
};
