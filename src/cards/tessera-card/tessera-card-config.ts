import {
  any,
  array,
  assign,
  boolean,
  enums,
  min,
  number,
  object,
  optional,
  string,
  union,
  nullable
} from "superstruct";
import {
  ActionConfig,
  actionConfigStruct,
  LovelaceCardConfig,
  LovelaceCardFeatureConfig,
} from "../../ha";
import { lovelaceCardConfigStruct } from "../../config/lovelace-card-config";

export type TesseraCardConfig = LovelaceCardConfig & {
  entity?: string;
  area?: string;
  // Content
  primary?: string;
  secondary?: string;
  color?: string;
  icon?: string;
  picture?: string;
  // Badges
  badge_icon?: string;
  badge_text?: string;
  badge_color?: string;
  // Style
  vertical?: boolean;
  multiline_secondary?: boolean;
  // Interactions
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  icon_tap_action?: ActionConfig;
  icon_hold_action?: ActionConfig;
  icon_double_tap_action?: ActionConfig;
  // Features
  features?: LovelaceCardFeatureConfig[];
  first_feature_position?: "bottom" | "inline";
  bottom_features_columns?: number;
  bottom_features_divider?: "visible" | "invisible" | "disabled";
  bottom_features_rows?: number[][];
  // Entity IDs for template
  entity_id?: string | string[];
  // Backwards compatibility from legacy template card
  /**
   * @deprecated Use color instead
   */
  icon_color?: string;
  /**
   * @deprecated Use vertical instead
   */
  layout?: string;
  /**
   * @deprecated Use grid_options instead
   */
  fill_container?: boolean;
};

export const tesseraCardConfigStruct = assign(
  lovelaceCardConfigStruct,
  object({
    // Context
    entity: optional(string()),
    area: optional(string()),
    // Content
    primary: optional(string()),
    secondary: optional(string()),
    color: optional(string()),
    icon: optional(string()),
    picture: optional(string()),
    // Badges
    badge_icon: optional(string()),
    badge_text: optional(string()),
    badge_color: optional(string()),
    // Style
    vertical: optional(boolean()),
    multiline_secondary: optional(boolean()),
    // Interactions
    tap_action: optional(actionConfigStruct),
    hold_action: optional(actionConfigStruct),
    double_tap_action: optional(actionConfigStruct),
    icon_tap_action: optional(actionConfigStruct),
    icon_hold_action: optional(actionConfigStruct),
    icon_double_tap_action: optional(actionConfigStruct),
    // Features
    features: optional(array(any())),
    first_feature_position: optional(enums(["bottom", "inline"])),
    bottom_features_columns: optional(min(number(), 1)),
    bottom_features_divider: optional(
      enums(["visible", "invisible", "disabled"])
    ),
    bottom_features_rows: optional(array(array((nullable(min(number(), 1)))))),
    // Entity IDs for template
    entity_id: optional(union([string(), array(string())])),
    // Backwards compatibility from legacy template card
    icon_color: optional(string()),
    layout: optional(string()),
    fill_container: optional(boolean()),
  })
);

export const ensureMigratedConfig = (
  config: TesseraCardConfig
): TesseraCardConfig => {
  const newConfig = { ...config };
  if (newConfig.icon_color) {
    delete newConfig.icon_color;
    if (newConfig.color == null) {
      newConfig.color = config.icon_color;
    }
  }
  if (newConfig.layout) {
    delete newConfig.layout;
    if (newConfig.vertical == null) {
      newConfig.vertical = config.layout === "vertical";
    }
  }
  delete newConfig.fill_container;
  return newConfig;
};

export const templateCardNeedsMigration = (
  config: TesseraCardConfig
): boolean => {
  return Boolean(config.icon_color || config.layout || config.fill_container);
};
