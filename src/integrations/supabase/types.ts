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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      athlete_attendance: {
        Row: {
          athlete_id: string
          coach_id: string
          created_at: string
          duration_minutes: number
          id: string
          notes: string
          presence: string
          rating: number | null
          session_date: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string
          presence?: string
          rating?: number | null
          session_date: string
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          notes?: string
          presence?: string
          rating?: number | null
          session_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_attendance_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_attendance_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_attendance_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_session_balances"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_attendance_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["athlete_id"]
          },
        ]
      }
      athlete_billing_assignments: {
        Row: {
          athlete_id: string
          auto_charge: boolean
          auto_mode: string
          coach_id: string
          id: string
          plan_id: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          auto_charge?: boolean
          auto_mode?: string
          coach_id: string
          id?: string
          plan_id: string
        }
        Update: {
          athlete_id?: string
          auto_charge?: boolean
          auto_mode?: string
          coach_id?: string
          id?: string
          plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_billing_assignments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_billing_assignments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_billing_assignments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_session_balances"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_billing_assignments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_billing_assignments_plan_id_coach_id_fkey"
            columns: ["plan_id", "coach_id"]
            isOneToOne: false
            referencedRelation: "athlete_billing_plans"
            referencedColumns: ["id", "coach_id"]
          },
        ]
      }
      athlete_billing_plans: {
        Row: {
          coach_id: string
          created_at: string
          discount_percent: number
          extra_presets: NonNullable<Json>
          half_month_rate: number
          hourly_rate: number
          id: string
          monthly_rate: number
          multiplier: number
          name: string
          session_rate: number
          weekly_rate: number
        }
        ComputedFields: never
        Insert: {
          coach_id: string
          created_at?: string
          discount_percent?: number
          extra_presets?: NonNullable<Json>
          half_month_rate?: number
          hourly_rate?: number
          id?: string
          monthly_rate?: number
          multiplier?: number
          name: string
          session_rate?: number
          weekly_rate?: number
        }
        Update: {
          coach_id?: string
          created_at?: string
          discount_percent?: number
          extra_presets?: NonNullable<Json>
          half_month_rate?: number
          hourly_rate?: number
          id?: string
          monthly_rate?: number
          multiplier?: number
          name?: string
          session_rate?: number
          weekly_rate?: number
        }
        Relationships: []
      }
      athlete_documents: {
        Row: {
          athlete_id: string
          coach_id: string
          created_at: string
          description: string | null
          file_name: string
          file_path: string
          file_url: string
          id: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          created_at?: string
          description?: string | null
          file_name: string
          file_path: string
          file_url: string
          id?: string
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          created_at?: string
          description?: string | null
          file_name?: string
          file_path?: string
          file_url?: string
          id?: string
        }
        Relationships: []
      }
      athlete_equipment_purchases: {
        Row: {
          amount: number
          athlete_id: string
          coach_id: string
          created_at: string
          delivered: boolean
          id: string
          item: string
          notes: string
          purchase_date: string
          quantity: number
          size: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          athlete_id: string
          coach_id: string
          created_at?: string
          delivered?: boolean
          id?: string
          item: string
          notes?: string
          purchase_date: string
          quantity?: number
          size?: string
        }
        Update: {
          amount?: number
          athlete_id?: string
          coach_id?: string
          created_at?: string
          delivered?: boolean
          id?: string
          item?: string
          notes?: string
          purchase_date?: string
          quantity?: number
          size?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_equipment_purchases_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_equipment_purchases_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_equipment_purchases_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_session_balances"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_equipment_purchases_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["athlete_id"]
          },
        ]
      }
      athlete_payments: {
        Row: {
          amount: number
          athlete_id: string
          billing_key: string | null
          booking_id: string | null
          calculation: Json | null
          coach_id: string
          created_at: string
          description: string
          due_date: string
          id: string
          notes: string
          paid_date: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          athlete_id: string
          billing_key?: string | null
          booking_id?: string | null
          calculation?: Json | null
          coach_id: string
          created_at?: string
          description: string
          due_date: string
          id?: string
          notes?: string
          paid_date?: string | null
          status?: string
        }
        Update: {
          amount?: number
          athlete_id?: string
          billing_key?: string | null
          booking_id?: string | null
          calculation?: Json | null
          coach_id?: string
          created_at?: string
          description?: string
          due_date?: string
          id?: string
          notes?: string
          paid_date?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_payments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_payments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_payments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_session_balances"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_payments_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["booking_id"]
          },
        ]
      }
      athlete_register: {
        Row: {
          age_group: string | null
          birth_date: string | null
          created_at: string
          created_by: string | null
          current_club: string | null
          full_name: string
          guardian_phone: string | null
          id: string
          instagram: string | null
          phone: string | null
          position: string | null
          profile_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          age_group?: string | null
          birth_date?: string | null
          created_at?: string
          created_by?: string | null
          current_club?: string | null
          full_name?: string
          guardian_phone?: string | null
          id?: string
          instagram?: string | null
          phone?: string | null
          position?: string | null
          profile_user_id?: string | null
        }
        Update: {
          age_group?: string | null
          birth_date?: string | null
          created_at?: string
          created_by?: string | null
          current_club?: string | null
          full_name?: string
          guardian_phone?: string | null
          id?: string
          instagram?: string | null
          phone?: string | null
          position?: string | null
          profile_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "athlete_register_profile_user_id_fkey"
            columns: ["profile_user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      athlete_session_packages: {
        Row: {
          athlete_id: string
          coach_id: string
          created_at: string
          id: string
          notes: string
          purchased_sessions: number
          start_date: string
          title: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          created_at?: string
          id?: string
          notes?: string
          purchased_sessions: number
          start_date: string
          title: string
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          created_at?: string
          id?: string
          notes?: string
          purchased_sessions?: number
          start_date?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_session_packages_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_session_packages_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "athlete_session_packages_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_session_balances"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "athlete_session_packages_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["athlete_id"]
          },
        ]
      }
      athlete_stats: {
        Row: {
          athlete_id: string
          body_zone: string | null
          category: string
          coach_id: string
          created_at: string
          id: string
          metric_name: string
          metric_value: number
          season_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          body_zone?: string | null
          category?: string
          coach_id: string
          created_at?: string
          id?: string
          metric_name: string
          metric_value?: number
          season_id: string
          updated_at?: string
        }
        Update: {
          athlete_id?: string
          body_zone?: string | null
          category?: string
          coach_id?: string
          created_at?: string
          id?: string
          metric_name?: string
          metric_value?: number
          season_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "athlete_stats_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          athlete_id: string
          coach_id: string
          created_at: string
          duration_minutes: number
          id: string
          slot_date: string
          source: string
          source_id: string | null
          start_time: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          created_at?: string
          duration_minutes?: number
          id?: string
          slot_date: string
          source: string
          source_id?: string | null
          start_time: string
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          slot_date?: string
          source?: string
          source_id?: string | null
          start_time?: string
        }
        Relationships: []
      }
      coach_athletes: {
        Row: {
          athlete_id: string
          coach_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          created_at?: string
          id?: string
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      coach_date_slots: {
        Row: {
          capacity: number | null
          coach_id: string
          created_at: string
          duration_minutes: number | null
          id: string
          is_blocked: boolean
          note: string | null
          slot_date: string
          start_time: string | null
        }
        ComputedFields: never
        Insert: {
          capacity?: number | null
          coach_id: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_blocked?: boolean
          note?: string | null
          slot_date: string
          start_time?: string | null
        }
        Update: {
          capacity?: number | null
          coach_id?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          is_blocked?: boolean
          note?: string | null
          slot_date?: string
          start_time?: string | null
        }
        Relationships: []
      }
      coach_recurring_slots: {
        Row: {
          active: boolean
          capacity: number
          coach_id: string
          created_at: string
          duration_minutes: number
          id: string
          start_time: string
          weekday: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          capacity?: number
          coach_id: string
          created_at?: string
          duration_minutes?: number
          id?: string
          start_time: string
          weekday: number
        }
        Update: {
          active?: boolean
          capacity?: number
          coach_id?: string
          created_at?: string
          duration_minutes?: number
          id?: string
          start_time?: string
          weekday?: number
        }
        Relationships: []
      }
      coach_schedule_settings: {
        Row: {
          coach_id: string
          created_at: string
          min_cancel_hours: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coach_id: string
          created_at?: string
          min_cancel_hours?: number
          updated_at?: string
        }
        Update: {
          coach_id?: string
          created_at?: string
          min_cancel_hours?: number
          updated_at?: string
        }
        Relationships: []
      }
      complementary_workout_items: {
        Row: {
          created_at: string
          exercise_name: string
          id: string
          library_file_id: string | null
          load: string | null
          notes: string | null
          reps: string | null
          rest_seconds: number | null
          sets: number | null
          sort_order: number
          workout_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exercise_name: string
          id?: string
          library_file_id?: string | null
          load?: string | null
          notes?: string | null
          reps?: string | null
          rest_seconds?: number | null
          sets?: number | null
          sort_order?: number
          workout_id: string
        }
        Update: {
          created_at?: string
          exercise_name?: string
          id?: string
          library_file_id?: string | null
          load?: string | null
          notes?: string | null
          reps?: string | null
          rest_seconds?: number | null
          sets?: number | null
          sort_order?: number
          workout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "complementary_workout_items_library_file_id_fkey"
            columns: ["library_file_id"]
            isOneToOne: false
            referencedRelation: "library_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "complementary_workout_items_workout_id_fkey"
            columns: ["workout_id"]
            isOneToOne: false
            referencedRelation: "complementary_workouts"
            referencedColumns: ["id"]
          },
        ]
      }
      complementary_workouts: {
        Row: {
          athlete_id: string
          coach_id: string
          completed_at: string | null
          created_at: string
          description: string | null
          id: string
          scheduled_date: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          scheduled_date?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          completed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          scheduled_date?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      custom_questionnaire_assignments: {
        Row: {
          athlete_id: string
          completed_at: string | null
          created_at: string
          id: string
          questionnaire_id: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          questionnaire_id: string
        }
        Update: {
          athlete_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          questionnaire_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "custom_questionnaire_assignments_questionnaire_id_fkey"
            columns: ["questionnaire_id"]
            isOneToOne: false
            referencedRelation: "custom_questionnaires"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_questionnaire_fields: {
        Row: {
          field_type: string
          id: string
          label: string
          options: Json | null
          questionnaire_id: string
          required: boolean
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          field_type?: string
          id?: string
          label: string
          options?: Json | null
          questionnaire_id: string
          required?: boolean
          sort_order?: number
        }
        Update: {
          field_type?: string
          id?: string
          label?: string
          options?: Json | null
          questionnaire_id?: string
          required?: boolean
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "custom_questionnaire_fields_questionnaire_id_fkey"
            columns: ["questionnaire_id"]
            isOneToOne: false
            referencedRelation: "custom_questionnaires"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_questionnaire_responses: {
        Row: {
          assignment_id: string
          created_at: string
          field_id: string
          file_url: string | null
          id: string
          number_value: number | null
          text_value: string | null
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          created_at?: string
          field_id: string
          file_url?: string | null
          id?: string
          number_value?: number | null
          text_value?: string | null
        }
        Update: {
          assignment_id?: string
          created_at?: string
          field_id?: string
          file_url?: string | null
          id?: string
          number_value?: number | null
          text_value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "custom_questionnaire_responses_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "custom_questionnaire_assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "custom_questionnaire_responses_field_id_fkey"
            columns: ["field_id"]
            isOneToOne: false
            referencedRelation: "custom_questionnaire_fields"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_questionnaires: {
        Row: {
          attachments: Json | null
          coach_id: string
          created_at: string
          description: string | null
          id: string
          next_run_at: string | null
          recurrence: string
          recurrence_active: boolean
          recurrence_day: number | null
          recurrence_hour: number
          title: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          coach_id: string
          created_at?: string
          description?: string | null
          id?: string
          next_run_at?: string | null
          recurrence?: string
          recurrence_active?: boolean
          recurrence_day?: number | null
          recurrence_hour?: number
          title: string
        }
        Update: {
          attachments?: Json | null
          coach_id?: string
          created_at?: string
          description?: string | null
          id?: string
          next_run_at?: string | null
          recurrence?: string
          recurrence_active?: boolean
          recurrence_day?: number | null
          recurrence_hour?: number
          title?: string
        }
        Relationships: []
      }
      event_registrations: {
        Row: {
          block_id: string
          created_at: string
          data: NonNullable<Json>
          event_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          block_id: string
          created_at?: string
          data?: NonNullable<Json>
          event_id: string
          id?: string
        }
        Update: {
          block_id?: string
          created_at?: string
          data?: NonNullable<Json>
          event_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_registrations_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          blocks: NonNullable<Json>
          cover_url: string | null
          created_at: string
          created_by: string | null
          id: string
          published: boolean
          slug: string
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocks?: NonNullable<Json>
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          published?: boolean
          slug: string
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          blocks?: NonNullable<Json>
          cover_url?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          published?: boolean
          slug?: string
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      free_trial_requests: {
        Row: {
          age: number
          availability: string
          club: string
          coach_notes: string | null
          consent_accepted_at: string | null
          consent_version: string | null
          created_at: string
          email: string
          full_name: string
          guardian_email: string | null
          guardian_name: string | null
          guardian_phone: string | null
          id: string
          last_contacted_at: string | null
          level: string
          notes: string | null
          phone: string | null
          position: string
          preferred_foot: string
          status: string
        }
        ComputedFields: never
        Insert: {
          age: number
          availability: string
          club: string
          coach_notes?: string | null
          consent_accepted_at?: string | null
          consent_version?: string | null
          created_at?: string
          email: string
          full_name: string
          guardian_email?: string | null
          guardian_name?: string | null
          guardian_phone?: string | null
          id?: string
          last_contacted_at?: string | null
          level: string
          notes?: string | null
          phone?: string | null
          position: string
          preferred_foot: string
          status?: string
        }
        Update: {
          age?: number
          availability?: string
          club?: string
          coach_notes?: string | null
          consent_accepted_at?: string | null
          consent_version?: string | null
          created_at?: string
          email?: string
          full_name?: string
          guardian_email?: string | null
          guardian_name?: string | null
          guardian_phone?: string | null
          id?: string
          last_contacted_at?: string | null
          level?: string
          notes?: string | null
          phone?: string | null
          position?: string
          preferred_foot?: string
          status?: string
        }
        Relationships: []
      }
      library_files: {
        Row: {
          coach_id: string
          created_at: string
          description: string | null
          file_name: string
          file_type: string | null
          file_url: string
          folder_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          coach_id: string
          created_at?: string
          description?: string | null
          file_name: string
          file_type?: string | null
          file_url: string
          folder_id: string
          id?: string
        }
        Update: {
          coach_id?: string
          created_at?: string
          description?: string | null
          file_name?: string
          file_type?: string | null
          file_url?: string
          folder_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_files_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "library_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      library_folder_assignments: {
        Row: {
          athlete_id: string
          created_at: string
          folder_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          created_at?: string
          folder_id: string
          id?: string
        }
        Update: {
          athlete_id?: string
          created_at?: string
          folder_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_folder_assignments_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "library_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      library_folders: {
        Row: {
          coach_id: string
          created_at: string
          description: string | null
          id: string
          name: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          coach_id: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          parent_id?: string | null
        }
        Update: {
          coach_id?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "library_folders_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "library_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          content: string | null
          created_at: string
          file_name: string | null
          file_type: string | null
          file_url: string | null
          id: string
          read_at: string | null
          receiver_id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          file_name?: string | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          read_at?: string | null
          receiver_id: string
          sender_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          file_name?: string | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          read_at?: string | null
          receiver_id?: string
          sender_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age_group: string | null
          avatar_url: string | null
          birth_date: string | null
          created_at: string
          current_club: string | null
          full_name: string
          guardian_phone: string | null
          id: string
          instagram: string | null
          phone: string | null
          position: string | null
          short_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age_group?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          current_club?: string | null
          full_name?: string
          guardian_phone?: string | null
          id?: string
          instagram?: string | null
          phone?: string | null
          position?: string | null
          short_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          age_group?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          created_at?: string
          current_club?: string | null
          full_name?: string
          guardian_phone?: string | null
          id?: string
          instagram?: string | null
          phone?: string | null
          position?: string | null
          short_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      questionnaire_recurrence_athletes: {
        Row: {
          athlete_id: string
          created_at: string
          id: string
          questionnaire_id: string
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          created_at?: string
          id?: string
          questionnaire_id: string
        }
        Update: {
          athlete_id?: string
          created_at?: string
          id?: string
          questionnaire_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "questionnaire_recurrence_athletes_questionnaire_id_fkey"
            columns: ["questionnaire_id"]
            isOneToOne: false
            referencedRelation: "custom_questionnaires"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          coach_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          coach_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          coach_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      session_reviews: {
        Row: {
          athlete_id: string
          booking_id: string | null
          coach_id: string
          created_at: string
          duration_minutes: number
          finishing: number | null
          id: string
          mobility: number | null
          notes: string
          occurred: boolean
          passing: number | null
          payment_id: string | null
          physical_condition: number | null
          session_date: string
          start_time: string
          weak_foot: number | null
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          booking_id?: string | null
          coach_id: string
          created_at?: string
          duration_minutes: number
          finishing?: number | null
          id?: string
          mobility?: number | null
          notes?: string
          occurred: boolean
          passing?: number | null
          payment_id?: string | null
          physical_condition?: number | null
          session_date: string
          start_time: string
          weak_foot?: number | null
        }
        Update: {
          athlete_id?: string
          booking_id?: string | null
          coach_id?: string
          created_at?: string
          duration_minutes?: number
          finishing?: number | null
          id?: string
          mobility?: number | null
          notes?: string
          occurred?: boolean
          passing?: number | null
          payment_id?: string | null
          physical_condition?: number | null
          session_date?: string
          start_time?: string
          weak_foot?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "session_reviews_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_reviews_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_reviews_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "athlete_session_balances"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "session_reviews_athlete_id_fkey"
            columns: ["athlete_id"]
            isOneToOne: false
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["athlete_id"]
          },
          {
            foreignKeyName: "session_reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "coach_session_review_queue"
            referencedColumns: ["booking_id"]
          },
          {
            foreignKeyName: "session_reviews_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "athlete_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      training_reports: {
        Row: {
          athlete_id: string
          coach_id: string
          created_at: string
          id: string
          improvements: string | null
          intensity_score: number | null
          mental_observations: string | null
          objective: string
          strengths: string | null
          technical_score: number | null
        }
        ComputedFields: never
        Insert: {
          athlete_id: string
          coach_id: string
          created_at?: string
          id?: string
          improvements?: string | null
          intensity_score?: number | null
          mental_observations?: string | null
          objective: string
          strengths?: string | null
          technical_score?: number | null
        }
        Update: {
          athlete_id?: string
          coach_id?: string
          created_at?: string
          id?: string
          improvements?: string | null
          intensity_score?: number | null
          mental_observations?: string | null
          objective?: string
          strengths?: string | null
          technical_score?: number | null
        }
        Relationships: []
      }
      upgrade_requests: {
        Row: {
          created_at: string
          id: string
          resolved_at: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          resolved_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          resolved_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      weekly_questionnaires: {
        Row: {
          confidence: number
          created_at: string
          fatigue: number
          id: string
          minutes_played: number
          motivation: number
          muscle_pain: number
          player_id: string
          sleep_quality: number
          week_start: string
        }
        ComputedFields: never
        Insert: {
          confidence: number
          created_at?: string
          fatigue: number
          id?: string
          minutes_played?: number
          motivation: number
          muscle_pain: number
          player_id: string
          sleep_quality: number
          week_start: string
        }
        Update: {
          confidence?: number
          created_at?: string
          fatigue?: number
          id?: string
          minutes_played?: number
          motivation?: number
          muscle_pain?: number
          player_id?: string
          sleep_quality?: number
          week_start?: string
        }
        Relationships: []
      }
    }
    Views: {
      athlete_directory: {
        Row: {
          age_group: string | null
          avatar_url: string | null
          birth_date: string | null
          created_at: string | null
          created_by: string | null
          current_club: string | null
          full_name: string | null
          guardian_phone: string | null
          id: string | null
          instagram: string | null
          phone: string | null
          position: string | null
          profile_user_id: string | null
          short_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "athlete_register_profile_user_id_fkey"
            columns: ["profile_user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      athlete_session_balances: {
        Row: {
          athlete_id: string | null
          full_name: string | null
          purchased_sessions: number | null
          start_date: string | null
          used_sessions: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      coach_session_review_queue: {
        Row: {
          athlete_id: string | null
          booking_id: string | null
          coach_id: string | null
          duration_minutes: number | null
          full_name: string | null
          profile_user_id: string | null
          slot_date: string | null
          start_time: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      athlete_register_metrics: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      calculate_athlete_payment: {
        Args: {
          p_athlete_id: string
          p_due?: string
          p_end: string
          p_extras?: Json
          p_generate?: boolean
          p_mode: string
          p_plan_id: string
          p_start: string
          p_units: number
        }
        Returns: Json
      }
      import_calendar_attendance: { Args: { p_date: string }; Returns: number }
      review_calendar_booking: {
        Args: {
          p_booking_id: string
          p_due?: string
          p_finishing?: number
          p_mobility?: number
          p_notes?: string
          p_occurred: boolean
          p_passing?: number
          p_physical_condition?: number
          p_weak_foot?: number
        }
        Returns: Json
      }
    }
    Enums: {
      app_role: "player" | "coach"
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
    Enums: {
      app_role: ["player", "coach"],
    },
  },
} as const
