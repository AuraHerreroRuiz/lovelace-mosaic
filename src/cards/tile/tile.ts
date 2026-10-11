import { LitElement, html, css } from "lit";
import { property, state } from "lit/decorators.js";
import type {
  HomeAssistant,
  LovelaceCard,
  LovelaceCardConfig,
} from "../../ha/types";

export class MosaicTile extends LitElement {
  // @property({ attribute: false }) public hass!: HomeAssistant;
  // @state() private _config?: LovelaceCardConfig & {
  //   entity?: string;
  //   name?: string;
  // };

  // public static getStubConfig() {
  //   return { type: "custom:mosaic-tile", entity: "" };
  // }

  public setConfig(
    config: LovelaceCardConfig & { entity?: string; name?: string },
  ) {}

  public getCardSize() {
    return 2;
  }

  protected render() {
    // if (!this._config || !this.hass) return html``;

    // const entity = this._config.entity;
    // const stateObj = entity ? this.hass.states[entity] : undefined;

    // const name =
    //   this._config.name ||
    //   (stateObj?.attributes?.friendly_name as string | undefined) ||
    //   entity ||
    //   "My Custom Card";

    return html`
      <ha-card>
        <h1>TEST</h1>
        <p>TEST A</p>
      </ha-card>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 16px;
    }
  `;
}

customElements.define("mosaic-tile", MosaicTile);

// TODO Move this to type? Or uhh??
declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description?: string;
    }>;
  }
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "mosaic-tile",
  name: "Mosaic Tile",
  description: "Highly customisable evolution of the tile cards",
});
