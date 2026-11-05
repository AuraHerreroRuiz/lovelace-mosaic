export type LovelaceCardFeatureConfig = {
  type: string;
} & Record<string, unknown>;

export interface LovelaceCardFeatureContext {
  entity_id?: string;
  area_id?: string
}

export type LovelaceCardFeaturePosition = "bottom" | "inline";
