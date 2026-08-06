export const MQTT_ROOT = "data";

export const TOPICS = [
  "weight_threshold",
  "class_a",
  "class_b",
  "class_c",
  "max_conveyor_speed",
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
  "reading",
] as const;

export type Topic = (typeof TOPICS)[number];

export function topic(t: Topic): string {
  return `${MQTT_ROOT}/${t}`;
}
