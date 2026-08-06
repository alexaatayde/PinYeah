export const MQTT_ROOT = "data";

export const TOPICS = [
  "weight_threshold",
  "class_a",
  "class_b",
  "class_c",
  "max_conveyor_speed",
  "a_current_weight",
  "b_current_weight",
  "c_current_weight",
  "a_counter",
  "b_counter",
  "c_counter",
  "a_bin_weight",
  "b_bin_weight",
  "c_bin_weight",
  "entry_counter",
  "reading",
] as const;

export type Topic = (typeof TOPICS)[number];

export function topic(t: Topic): string {
  return `${MQTT_ROOT}/${t}`;
}
