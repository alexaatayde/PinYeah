export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: {
          id: string;
          company: string;
          class_key: string;
          qty_processed: number;
          qty_target: number;
          due_label: string;
          status: string;
          urgent: boolean;
          title: string | null;
          started_label: string | null;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          company: string;
          class_key: string;
          qty_processed?: number;
          qty_target: number;
          due_label: string;
          status?: string;
          urgent?: boolean;
          title?: string | null;
          started_label?: string | null;
          completed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          company?: string;
          class_key?: string;
          qty_processed?: number;
          qty_target?: number;
          due_label?: string;
          status?: string;
          urgent?: boolean;
          title?: string | null;
          started_label?: string | null;
          completed_at?: string | null;
          created_at?: string;
        };
      };
      system_logs: {
        Row: {
          id: number;
          timestamp: string;
          source: string;
          class_key: string;
          payload: string;
          status: string;
        };
        Insert: {
          id?: number;
          timestamp?: string;
          source: string;
          class_key: string;
          payload: string;
          status: string;
        };
        Update: {
          id?: number;
          timestamp?: string;
          source?: string;
          class_key?: string;
          payload?: string;
          status?: string;
        };
      };
      processing_logs: {
        Row: {
          id: number;
          class_index_id: string;
          class_key: string;
          measured_weight: number;
          weight_range: string;
          assigned_crate: string;
          timestamp: string;
          conveyor_station: string;
          sensor_status: string;
          processing_status: string;
        };
        Insert: {
          id?: number;
          class_index_id: string;
          class_key: string;
          measured_weight: number;
          weight_range: string;
          assigned_crate: string;
          timestamp?: string;
          conveyor_station: string;
          sensor_status: string;
          processing_status: string;
        };
        Update: {
          id?: number;
          class_index_id?: string;
          class_key?: string;
          measured_weight?: number;
          weight_range?: string;
          assigned_crate?: string;
          timestamp?: string;
          conveyor_station?: string;
          sensor_status?: string;
          processing_status?: string;
        };
      };
      devices: {
        Row: {
          id: string;
          class_key: string;
          grams: number;
          timestamp: string;
        };
        Insert: {
          id: string;
          class_key: string;
          grams: number;
          timestamp?: string;
        };
        Update: {
          id?: string;
          class_key?: string;
          grams?: number;
          timestamp?: string;
        };
      };
      crates: {
        Row: {
          crate_id: string;
          class_key: string;
          pineapple_count: number;
          max_capacity: number;
          total_weight_grams: number;
          status: string;
          last_updated: string;
          station_id: string;
        };
        Insert: {
          crate_id: string;
          class_key: string;
          pineapple_count?: number;
          max_capacity?: number;
          total_weight_grams?: number;
          status?: string;
          last_updated?: string;
          station_id: string;
        };
        Update: {
          crate_id?: string;
          class_key?: string;
          pineapple_count?: number;
          max_capacity?: number;
          total_weight_grams?: number;
          status?: string;
          last_updated?: string;
          station_id?: string;
        };
      };
      conveyor_stations: {
        Row: {
          station_id: string;
          name: string;
          status: string;
          pineapples_processed: number;
          current_weight: number | null;
          current_class: string | null;
          last_event_time: string;
          sensor_health: string;
        };
        Insert: {
          station_id: string;
          name: string;
          status?: string;
          pineapples_processed?: number;
          current_weight?: number | null;
          current_class?: string | null;
          last_event_time?: string;
          sensor_health?: string;
        };
        Update: {
          station_id?: string;
          name?: string;
          status?: string;
          pineapples_processed?: number;
          current_weight?: number | null;
          current_class?: string | null;
          last_event_time?: string;
          sensor_health?: string;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
    CompositeTypes: {};
  };
}
