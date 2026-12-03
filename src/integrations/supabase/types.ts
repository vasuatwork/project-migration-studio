export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      provider_bookings: {
        Row: {
          booking_at: string | null
          created_at: string
          customer_name: string
          id: string
          notes: string
          provider_id: string
          quoted_amount: number | null
          service_address: string
          service_name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          booking_at?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          notes?: string
          provider_id: string
          quoted_amount?: number | null
          service_address?: string
          service_name?: string
          status?: string
        }
        Update: {
          booking_at?: string | null
          created_at?: string
          customer_name?: string
          id?: string
          notes?: string
          provider_id?: string
          quoted_amount?: number | null
          service_address?: string
          service_name?: string
          status?: string
        }
        Relationships: []
      }
      provider_company_documents: {
        Row: {
          created_at: string
          document_type: string
          file_name: string
          file_path: string
          id: string
          provider_id: string
          review_status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_type?: string
          file_name: string
          file_path: string
          id?: string
          provider_id: string
          review_status?: string
        }
        Update: {
          created_at?: string
          document_type?: string
          file_name?: string
          file_path?: string
          id?: string
          provider_id?: string
          review_status?: string
        }
        Relationships: []
      }
      provider_messages: {
        Row: {
          conversation_key: string
          customer_name: string
          direction: string
          id: string
          message_text: string
          provider_id: string
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          conversation_key: string
          customer_name?: string
          direction?: string
          id?: string
          message_text: string
          provider_id: string
          sent_at?: string
        }
        Update: {
          conversation_key?: string
          customer_name?: string
          direction?: string
          id?: string
          message_text?: string
          provider_id?: string
          sent_at?: string
        }
        Relationships: []
      }
      provider_notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          provider_id: string
          read_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          created_at?: string
          id?: string
          provider_id: string
          read_at?: string | null
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          provider_id?: string
          read_at?: string | null
          title?: string
        }
        Relationships: []
      }
      provider_payments: {
        Row: {
          amount: number
          booking_id: string | null
          created_at: string
          id: string
          paid_at: string | null
          provider_id: string
          service_name: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          booking_id?: string | null
          created_at?: string
          id?: string
          paid_at?: string | null
          provider_id: string
          service_name?: string
          status?: string
        }
        Update: {
          amount?: number
          booking_id?: string | null
          created_at?: string
          id?: string
          paid_at?: string | null
          provider_id?: string
          service_name?: string
          status?: string
        }
        Relationships: []
      }
      provider_profiles: {
        Row: {
          company_name: string | null
          created_at: string
          email: string
          full_name: string
          onboarding_step: number
          phone: string | null
          profile_complete: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          created_at?: string
          email?: string
          full_name?: string
          onboarding_step?: number
          phone?: string | null
          profile_complete?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          company_name?: string | null
          created_at?: string
          email?: string
          full_name?: string
          onboarding_step?: number
          phone?: string | null
          profile_complete?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      provider_reviews: {
        Row: {
          created_at: string
          customer_name: string
          id: string
          provider_id: string
          rating: number
          review_text: string
          service_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string
          id?: string
          provider_id: string
          rating: number
          review_text?: string
          service_name?: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          id?: string
          provider_id?: string
          rating?: number
          review_text?: string
          service_name?: string
        }
        Relationships: []
      }
      provider_service_areas: {
        Row: {
          city: string
          created_at: string
          id: string
          postcode: string
          provider_id: string
          travel_radius: number
        }
        ComputedFields: never
        Insert: {
          city: string
          created_at?: string
          id?: string
          postcode?: string
          provider_id: string
          travel_radius?: number
        }
        Update: {
          city?: string
          created_at?: string
          id?: string
          postcode?: string
          provider_id?: string
          travel_radius?: number
        }
        Relationships: []
      }
      provider_services: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          is_active: boolean
          price_from: number | null
          provider_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          price_from?: number | null
          provider_id: string
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_active?: boolean
          price_from?: number | null
          provider_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      provider_working_hours: {
        Row: {
          created_at: string
          ends_at: string | null
          id: string
          is_available: boolean
          notice_hours: number
          provider_id: string
          starts_at: string | null
          weekday: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ends_at?: string | null
          id?: string
          is_available?: boolean
          notice_hours?: number
          provider_id: string
          starts_at?: string | null
          weekday: number
        }
        Update: {
          created_at?: string
          ends_at?: string | null
          id?: string
          is_available?: boolean
          notice_hours?: number
          provider_id?: string
          starts_at?: string | null
          weekday?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
