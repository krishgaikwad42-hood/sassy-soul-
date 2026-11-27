// ============================================================
// DATABASE TYPE DEFINITIONS — Sassy Soul Creation PhotoFilms
// Generated from Supabase schema
// ============================================================

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type UserRole = "ADMIN" | "SUPER_ADMIN" | "CLIENT";
export type MediaSource = "GOOGLE_DRIVE" | "SUPABASE_STORAGE";
export type MediaType = "IMAGE" | "VIDEO" | "OTHER";
export type MediaVisibility = "PUBLIC" | "PRIVATE" | "HIDDEN";
export type SyncStatus = "SYNCED" | "STALE" | "ERROR";
export type WeddingStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";
export type EnquiryStatus = "NEW" | "CONTACTED" | "FOLLOW_UP" | "CONVERTED" | "CLOSED";
export type BookingStatus = "ENQUIRY" | "DISCUSSION" | "CONFIRMED" | "ADVANCE_PAID" | "COMPLETED" | "CANCELLED";

type MakeInsert<Row, Req extends keyof Row> = Pick<Row, Req> & Partial<Omit<Row, Req>>;

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: UserRole;
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["profiles"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Relationships: [];
      };
      weddings: {
        Row: {
          id: string;
          slug: string;
          couple_name: string;
          bride_name: string | null;
          groom_name: string | null;
          wedding_date: string | null;
          location: string | null;
          venue: string | null;
          description: string | null;
          cover_image_url: string | null;
          story: string | null;
          status: WeddingStatus;
          drive_folder_id: string | null;
          drive_folder_name: string | null;
          last_synced_at: string | null;
          private_gallery_enabled: boolean;
          downloads_enabled: boolean;
          featured: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["weddings"]["Row"], "slug" | "couple_name">;
        Update: Partial<Database["public"]["Tables"]["weddings"]["Row"]>;
        Relationships: [];
      };
      wedding_clients: {
        Row: { id: string; wedding_id: string; client_id: string; created_at: string };
        Insert: MakeInsert<Database["public"]["Tables"]["wedding_clients"]["Row"], "wedding_id" | "client_id">;
        Update: Partial<Database["public"]["Tables"]["wedding_clients"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "wedding_clients_client_id_fkey";
            columns: ["client_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "wedding_clients_wedding_id_fkey";
            columns: ["wedding_id"];
            isOneToOne: false;
            referencedRelation: "weddings";
            referencedColumns: ["id"];
          }
        ];
      };
      media: {
        Row: {
          id: string;
          wedding_id: string | null;
          drive_file_id: string | null;
          drive_folder_id: string | null;
          parent_folder_id: string | null;
          source: MediaSource;
          file_name: string;
          mime_type: string | null;
          media_type: MediaType | null;
          storage_path: string | null;
          drive_web_url: string | null;
          drive_thumbnail_url: string | null;
          folder_path: string | null;
          category: string | null;
          width: number | null;
          height: number | null;
          duration_seconds: number | null;
          file_size: number | null;
          drive_created_at: string | null;
          drive_modified_at: string | null;
          visibility: MediaVisibility;
          featured: boolean;
          sort_order: number;
          sync_status: SyncStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["media"]["Row"], "source" | "file_name">;
        Update: Partial<Database["public"]["Tables"]["media"]["Row"]>;
        Relationships: [];
      };
      portfolio_projects: {
        Row: {
          id: string; slug: string; title: string; couple_name: string | null;
          category: string | null; event_date: string | null; location: string | null;
          description: string | null; cover_image_url: string | null;
          featured: boolean; published: boolean; sort_order: number;
          created_at: string; updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["portfolio_projects"]["Row"], "slug" | "title">;
        Update: Partial<Database["public"]["Tables"]["portfolio_projects"]["Row"]>;
        Relationships: [];
      };
      packages: {
        Row: {
          id: string; name: string; slug: string | null; description: string | null;
          price_label: string | null; features: Json; featured: boolean;
          published: boolean; sort_order: number; created_at: string; updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["packages"]["Row"], "name">;
        Update: Partial<Database["public"]["Tables"]["packages"]["Row"]>;
        Relationships: [];
      };
      testimonials: {
        Row: {
          id: string; couple_name: string; client_name: string | null; review: string;
          rating: number | null; image_url: string | null; wedding_date: string | null;
          published: boolean; sort_order: number; created_at: string; updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["testimonials"]["Row"], "couple_name" | "review">;
        Update: Partial<Database["public"]["Tables"]["testimonials"]["Row"]>;
        Relationships: [];
      };
      enquiries: {
        Row: {
          id: string; name: string; phone: string | null; email: string;
          event_type: string | null; event_date: string | null; location: string | null;
          events_count: number | null; budget_range: string | null; message: string | null;
          status: EnquiryStatus; notes: string | null; source: string;
          created_at: string; updated_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["enquiries"]["Row"], "name" | "email">;
        Update: Partial<Database["public"]["Tables"]["enquiries"]["Row"]>;
        Relationships: [];
      };
      bookings: {
        Row: {
          id: string; enquiry_id: string | null; wedding_id: string | null;
          client_id: string | null; package_id: string | null; event_date: string | null;
          total_amount: number | null; advance_paid: number; remaining: number | null;
          status: BookingStatus; notes: string | null; created_at: string; updated_at: string;
        };
        Insert: Partial<Omit<Database["public"]["Tables"]["bookings"]["Row"], "remaining">>;
        Update: Partial<Omit<Database["public"]["Tables"]["bookings"]["Row"], "remaining">>;
        Relationships: [
          {
            foreignKeyName: "bookings_wedding_id_fkey";
            columns: ["wedding_id"];
            isOneToOne: false;
            referencedRelation: "weddings";
            referencedColumns: ["id"];
          }
        ];
      };
      site_settings: {
        Row: { key: string; value: Json | null; updated_at: string };
        Insert: { key: string; value?: Json | null };
        Update: Partial<Database["public"]["Tables"]["site_settings"]["Insert"]>;
        Relationships: [];
      };
      audit_logs: {
        Row: {
          id: number; actor_id: string | null; action: string; resource: string | null;
          resource_id: string | null; details: Json | null; created_at: string;
        };
        Insert: MakeInsert<Database["public"]["Tables"]["audit_logs"]["Row"], "action">;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
