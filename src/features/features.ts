import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import type { HomeAssistant } from "../ha/types";
import type {
  LovelaceCardFeatureContext,
  LovelaceCardFeaturePosition,
} from "../ha/panels/lovelace/card-features/types";
import { MosaicCardFeatureConfig } from "./types";

/**
 * Mossaic tile feature component
 *
 * @element mosaic-card-features
 *
 * @summary
 * A card features component, used in mosaic cards to display extra features in card.
 *
 * @cssprop --ha-card-features-border-radius - The border radius of the card features. defaults to `var(--ha-border-radius-lg)`.
 *
 */
@customElement("mosaic-card-features")
export class MosaicCardFeatures extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ attribute: false }) public context!: LovelaceCardFeatureContext;

  @property({ attribute: false }) public features?: MosaicCardFeatureConfig[];

  @property({ attribute: false }) public color?: string;

  @property({ attribute: false })
  public position?: LovelaceCardFeaturePosition;

  @property({ type: Number, reflect: true })
  public columns = 1;

  protected render() {
    if (!this.features) {
      return nothing;
    }
    const lastIndex = this.features.length - 1;
    const columns = Math.max(this.columns, 1);
    let columnOffset = 0;
    this.style.setProperty('--mosaic-feature-columns',String(this.columns))
    return html`
      ${this.features.map((feature, index) => {
        const column = (index + columnOffset) % columns;
        let fullWidth = false;
        if (feature.mosaic_full_width && (column !== 0 || index == lastIndex)) {
          console.warn(
            `${index == lastIndex ? `The ${lastIndex == 0 ? "first" : "last"} feature` : "A feature not in the first column"} cannot have mosaic_full_width set to true.`,
            this
          );
        } else if (feature.mosaic_full_width) {
          columnOffset += columns - 1;
          fullWidth = true;
        } else if (column === 0 && index === lastIndex) {
          fullWidth = true;
        }
        return html`
          <hui-card-feature
            class=${classMap({
              divided: column > 0,
              wide: fullWidth,
            })}
            .hass=${this.hass}
            .context=${this.context}
            .color=${this.color}
            .feature=${feature}
            .position=${this.position}
          ></hui-card-feature>
        `;
      })}
    `;
  }

  static styles = css`
    :host {
      --feature-color: var(--state-icon-color);
      --feature-height: 42px;
      --feature-columns: 1;
      --feature-border-radius: var(
        --ha-card-features-border-radius,
        var(--ha-border-radius-lg)
      );
      --feature-button-spacing: 12px;
      --feature-column-gap: var(
        --ha-card-feature-column-gap,
        var(--ha-card-feature-gap, 12px)
      );
      --feature-divider-inset: var(--ha-card-feature-divider-inset, 0px);
      pointer-events: none;
      position: relative;
      width: 100%;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--ha-card-feature-gap, 12px) var(--feature-column-gap);
      box-sizing: border-box;
      align-content: space-evenly;
    }
    :not(:host([columns="1"])) {
      grid-template-columns: repeat(var(--mosaic-feature-columns), minmax(0, 1fr));
    }
    .wide {
      grid-column: 1 / -1;
    }
    /* pull the divider out of the column and into the middle of the gutter */
    .divided {
      box-sizing: border-box;
      margin-inline-start: calc(-1 * var(--feature-divider-inset));
      padding-inline-start: var(--feature-divider-inset);
      border-inline-start: var(--ha-card-feature-divider, none);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "mosaic-card-features": MosaicCardFeatures;
  }
}
