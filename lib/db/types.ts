export type ProjectCategory = "platform" | "website" | "design";
export type MockLayout = "dashboard" | "landing" | "report" | "mobile" | "email";

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: number;
  role: string;
  stack: string[];
  live_url: string | null;
  image_url: string | null; // screenshot / cover (optional)
  video_url: string | null; // mp4 loop for the show reel (optional)
  accent: string; // hex, used by the generated visual
  layout: MockLayout; // generated visual style when no image is set
  featured: boolean; // appears in the Show Reel
  sort_order: number;
  published: boolean;
}

export type InquiryStatus = "new" | "replied" | "archived";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string | null;
  project_type: string | null;
  budget: string | null;
  message: string;
  source: string | null;
  status: InquiryStatus;
  created_at: string;
}

export type NewInquiry = Omit<Inquiry, "id" | "status" | "created_at">;

export interface Repository {
  kind: "supabase" | "local";
  getProjects(): Promise<Project[]>;
  createInquiry(input: NewInquiry): Promise<Inquiry>;
  listInquiries(): Promise<Inquiry[]>;
  updateInquiryStatus(id: string, status: InquiryStatus): Promise<void>;
}
