export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      change_requests: {
        Row: {
          admin_notes: string | null;
          created_at: string;
          description: string;
          id: string;
          price_impact: number | null;
          project_id: string;
          requested_by: string;
          resolved_at: string | null;
          scope_impact: string | null;
          status: Database["public"]["Enums"]["change_request_status"];
          timeline_impact_weeks: number | null;
          title: string;
          updated_at: string;
        };
        Insert: {
          admin_notes?: string | null;
          created_at?: string;
          description: string;
          id?: string;
          price_impact?: number | null;
          project_id: string;
          requested_by: string;
          resolved_at?: string | null;
          scope_impact?: string | null;
          status?: Database["public"]["Enums"]["change_request_status"];
          timeline_impact_weeks?: number | null;
          title: string;
          updated_at?: string;
        };
        Update: {
          admin_notes?: string | null;
          description?: string;
          price_impact?: number | null;
          scope_impact?: string | null;
          status?: Database["public"]["Enums"]["change_request_status"];
          timeline_impact_weeks?: number | null;
          title?: string;
        };
        Relationships: [];
      };
      equity_applications: {
        Row: {
          additional_notes: string | null;
          admin_notes: string | null;
          applicant_email: string;
          applicant_name: string;
          commitment_level: Database["public"]["Enums"]["commitment_level"];
          created_at: string;
          equity_willingness: number;
          id: string;
          idea_description: string;
          market: string;
          pitch_deck_url: string | null;
          reviewed_at: string | null;
          stage: Database["public"]["Enums"]["startup_stage"];
          status: Database["public"]["Enums"]["equity_app_status"];
          updated_at: string;
          user_id: string | null;
          website_url: string | null;
        };
        Insert: {
          additional_notes?: string | null;
          applicant_email: string;
          applicant_name: string;
          commitment_level: Database["public"]["Enums"]["commitment_level"];
          equity_willingness: number;
          id?: string;
          idea_description: string;
          market: string;
          pitch_deck_url?: string | null;
          stage: Database["public"]["Enums"]["startup_stage"];
          status?: Database["public"]["Enums"]["equity_app_status"];
          user_id?: string | null;
          website_url?: string | null;
        };
        Update: {
          status?: Database["public"]["Enums"]["equity_app_status"];
          admin_notes?: string | null;
          reviewed_at?: string | null;
        };
        Relationships: [];
      };
      files: {
        Row: {
          created_at: string;
          description: string | null;
          file_name: string;
          file_size: number | null;
          id: string;
          mime_type: string | null;
          project_id: string;
          storage_path: string;
          type: Database["public"]["Enums"]["file_type"];
          uploaded_by: string;
        };
        Insert: {
          file_name: string;
          file_size?: number | null;
          id?: string;
          mime_type?: string | null;
          project_id: string;
          storage_path: string;
          type?: Database["public"]["Enums"]["file_type"];
          uploaded_by: string;
          description?: string | null;
        };
        Update: {};
        Relationships: [];
      };
      messages: {
        Row: {
          attachments: Json | null;
          content: string;
          created_at: string;
          id: string;
          is_system_message: boolean | null;
          project_id: string;
          read_at: string | null;
          sender_id: string;
        };
        Insert: {
          content: string;
          id?: string;
          project_id: string;
          sender_id: string;
          is_system_message?: boolean;
          attachments?: Json | null;
        };
        Update: {
          read_at?: string | null;
        };
        Relationships: [];
      };
      milestones: {
        Row: {
          amount: number;
          completed_at: string | null;
          created_at: string;
          deliverables: Json | null;
          description: string | null;
          due_date: string | null;
          id: string;
          project_id: string;
          sort_order: number;
          status: Database["public"]["Enums"]["milestone_status"];
          title: string;
          updated_at: string;
        };
        Insert: {
          amount?: number;
          id?: string;
          project_id: string;
          sort_order?: number;
          status?: Database["public"]["Enums"]["milestone_status"];
          title: string;
          description?: string | null;
          due_date?: string | null;
          deliverables?: Json | null;
        };
        Update: {
          status?: Database["public"]["Enums"]["milestone_status"];
          completed_at?: string | null;
        };
        Relationships: [];
      };
      payments: {
        Row: {
          amount: number;
          created_at: string;
          currency: string;
          id: string;
          metadata: Json | null;
          milestone_id: string | null;
          paid_at: string | null;
          project_id: string;
          provider: Database["public"]["Enums"]["payment_provider"];
          provider_payment_id: string | null;
          provider_transaction_id: string | null;
          status: Database["public"]["Enums"]["payment_status"];
          updated_at: string;
        };
        Insert: {
          amount: number;
          id?: string;
          milestone_id?: string | null;
          project_id: string;
          provider: Database["public"]["Enums"]["payment_provider"];
          provider_payment_id?: string | null;
          provider_transaction_id?: string | null;
          status?: Database["public"]["Enums"]["payment_status"];
          currency?: string;
          metadata?: Json | null;
        };
        Update: {
          status?: Database["public"]["Enums"]["payment_status"];
          paid_at?: string | null;
          provider_transaction_id?: string | null;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          company: string | null;
          created_at: string;
          email: string;
          full_name: string | null;
          id: string;
          role: Database["public"]["Enums"]["user_role"];
          updated_at: string;
        };
        Insert: {
          email: string;
          id: string;
          avatar_url?: string | null;
          company?: string | null;
          full_name?: string | null;
          role?: Database["public"]["Enums"]["user_role"];
        };
        Update: {
          avatar_url?: string | null;
          company?: string | null;
          full_name?: string | null;
        };
        Relationships: [];
      };
      project_modules: {
        Row: {
          config: Json | null;
          created_at: string;
          id: string;
          module_id: string;
          module_name: string;
          price: number;
          project_id: string;
          timeline_weeks: number;
        };
        Insert: {
          id?: string;
          module_id: string;
          module_name: string;
          price?: number;
          project_id: string;
          timeline_weeks?: number;
          config?: Json | null;
        };
        Update: {};
        Relationships: [];
      };
      projects: {
        Row: {
          category: Database["public"]["Enums"]["project_category"];
          config_snapshot: Json;
          created_at: string;
          estimated_weeks: number | null;
          id: string;
          name: string;
          notes: string | null;
          payment_method: string | null;
          payment_provider: string | null;
          prepay_discount_applied: boolean | null;
          status: Database["public"]["Enums"]["project_status"];
          tier: Database["public"]["Enums"]["project_tier"];
          total_price: number;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          category: Database["public"]["Enums"]["project_category"];
          id?: string;
          name?: string;
          tier: Database["public"]["Enums"]["project_tier"];
          user_id: string;
          config_snapshot?: Json;
          estimated_weeks?: number | null;
          payment_method?: string | null;
          payment_provider?: string | null;
          total_price?: number;
        };
        Update: {
          status?: Database["public"]["Enums"]["project_status"];
          config_snapshot?: Json;
          total_price?: number;
          estimated_weeks?: number | null;
          payment_method?: string | null;
          payment_provider?: string | null;
          prepay_discount_applied?: boolean | null;
          name?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: { Args: never; Returns: boolean };
    };
    Enums: {
      change_request_status:
        | "pending"
        | "quoted"
        | "approved"
        | "rejected"
        | "paid"
        | "implemented";
      commitment_level: "full_time" | "part_time" | "weekends_only" | "advisory";
      equity_app_status:
        | "under_review"
        | "accepted_for_discussion"
        | "in_due_diligence"
        | "terms_offered"
        | "accepted"
        | "not_selected"
        | "withdrawn";
      file_type: "deliverable" | "contract" | "document" | "asset" | "other";
      milestone_status: "pending" | "in_progress" | "completed" | "blocked";
      payment_provider: "stripe" | "razorpay";
      payment_status: "pending" | "processing" | "completed" | "failed" | "refunded";
      project_category:
        | "business_website"
        | "ecommerce_platform"
        | "saas_mvp"
        | "internal_tool"
        | "landing_funnel";
      project_status:
        | "configuring"
        | "pending_payment"
        | "paid"
        | "in_progress"
        | "on_hold"
        | "completed"
        | "cancelled";
      project_tier: "starter" | "growth" | "advanced";
      startup_stage: "idea" | "prototype" | "mvp" | "early_revenue" | "scaling";
      user_role: "client" | "admin";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

// Helper types
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T];
