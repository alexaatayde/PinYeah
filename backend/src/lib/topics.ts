export const MQTT_ROOT = "data";

export const TOPICS = [
  "weight_threshold",
  "class_a",
  "class_b",
  "class_c",
  "max_conveyor_speed",
  "conveyor_speed_fraction",
  "conveyor_stopped",
  "entry_diffuser",
  "c_current_weight",
  "b_current_weight",
  "a_current_weight",
  "c_counter",
  "b_counter",
  "a_counter",
  "entry_counter",
  "c_bin_weight",
  "b_bin_weight",
  "a_bin_weight",
  "c_bin_quantity",
  "b_bin_quantity",
  "a_bin_quantity",
  "c_avg_class_weight",
  "b_avg_class_weight",
  "a_avg_class_weight",
  "max_bin_quantity",
  "max_avg_bin_weight",
  "stability_delta",
  "min_weight",
  "active",
  "scale_c_state",
  "scale_b_state",
  "scale_a_state",
  "scale_c_prev",
  "scale_b_prev",
  "scale_a_prev",
  "c_below_count",
  "b_below_count",
  "a_below_count",
  "c_diffuser",
  "b_diffuser",
  "a_diffuser",
  "reading",
] as const;

export type Topic = (typeof TOPICS)[number];

export function topic(t: Topic): string {
  return `${MQTT_ROOT}/${t}`;
}
