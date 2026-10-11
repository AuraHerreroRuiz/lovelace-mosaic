export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed: string;
  last_updated: string;
  context: { id: string; user_id: string | null; parent_id: string | null };
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  config: {
    country: string;
    currency: string;
    language: string;
    latitude: number;
    longitude: number;
    time_zone: string;
    unit_system: {
      length: string;
      volume: string;
      temperature: string;
    };
  };
  user: {
    id: string;
    name: string;
    is_owner: boolean;
  };
  connection: {
    subscribeEvents: (
      callback: (event: any) => void,
      eventType?: string
    ) => Promise<() => Promise<void>>;
    callService: (
      domain: string,
      service: string,
      serviceData?: Record<string, unknown>
    ) => Promise<void>;
  };
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>
  ) => Promise<void>;
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export interface LovelaceCard {
  hass: HomeAssistant;
  setConfig(config: LovelaceCardConfig): void;
  getCardSize?(): number | Promise<number>;
}
