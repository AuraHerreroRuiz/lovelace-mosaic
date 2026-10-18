import { LovelaceCardFeatureConfig } from "../../../ha";

interface EntityConfig {
  entity: string;
  type?: string;
  name?: string;
  icon?: string;
  image?: string;
}

interface LovelaceHeaderFooterConfig {
  type: "buttons" | "graph" | "picture";
}

interface SubElementEditorConfig {
  index?: number;
  elementConfig?: LovelaceCardFeatureConfig;
  saveElementConfig?: (elementConfig: any) => void;
  context?: any;
  type:
    | "header"
    | "footer"
    | "row"
    | "feature"
    | "element"
    | "heading-badge"
    | "chip";
}

export interface EditSubElementEvent<T = any, C = any> {
  type: SubElementEditorConfig["type"];
  context?: C;
  config: T;
  saveConfig: (config: T) => void;
}

export interface EditDetailElementEvent {
  subElementConfig: SubElementEditorConfig;
}
