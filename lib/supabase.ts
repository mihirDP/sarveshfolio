import { createClient } from "@supabase/supabase-js";

// Provide default values to prevent errors since we're using local data now
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://example.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dummy-key";

// Create client with default values - not actually used in the app anymore
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      project_media: {
        Row: {
          id: string;
          project_id: string;
          type: "image" | "video";
          url: string;
          order_index: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          type: "image" | "video";
          url: string;
          order_index: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          type?: "image" | "video";
          url?: string;
          order_index?: number;
          created_at?: string;
        };
      };
      project_categories: {
        Row: {
          id: string;
          project_id: string;
          category: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          category: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          category?: string;
          created_at?: string;
        };
      };
      project_software: {
        Row: {
          id: string;
          project_id: string;
          software: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          software: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          software?: string;
          created_at?: string;
        };
      };
    };
  };
}

export type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
export type ProjectMediaRow =
  Database["public"]["Tables"]["project_media"]["Row"];
export type ProjectCategoryRow =
  Database["public"]["Tables"]["project_categories"]["Row"];
export type ProjectSoftwareRow =
  Database["public"]["Tables"]["project_software"]["Row"];
