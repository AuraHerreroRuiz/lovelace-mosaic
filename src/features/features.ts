import { LitElement, css, html, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import type { HomeAssistant } from "../ha/types";
import type {
  LovelaceCardFeatureConfig,
  LovelaceCardFeatureContext,
  LovelaceCardFeaturePosition,
} from "../ha/panels/lovelace/card-features/types";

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

  @property({ attribute: false }) public features?: LovelaceCardFeatureConfig[];

  @property({ attribute: false }) public color?: string;

  @property({ attribute: false }) public row_layout?: number[][];

  @property({ attribute: false })
  public position?: LovelaceCardFeaturePosition;

  @property({ type: Number, reflect: true })
  public columns = 1;

  protected render() {
    if (!this.features) {
      return nothing;
    }
    const columns = Math.max(this.columns, 1);
    this.style.setProperty("--mosaic-feature-columns", String(columns));
    const lastIndex = this.features.length - 1;
    const lastFeatureSpan = columns - (lastIndex % columns);
    const { gridAreaTemplate, dividedFeatureIndeces } = this.calculateRowLayout(
      this.row_layout
    );
    this.style.setProperty("--mosaic-grid-feature-areas", gridAreaTemplate);
    this.style.setProperty(
      "--mosaic-last-feature-end",
      `span ${lastFeatureSpan}`
    );
    return html`
      ${this.features.map((feature, index) => {
        const column = index % columns;
        let gridAreaStyle;
        if (this.features?.length !== 1 && this.row_layout) {
          gridAreaStyle = "grid-area: bottom-feature-" + index;
        }
        return html`
          <hui-card-feature
            class=${classMap({
              divided:
                (dividedFeatureIndeces.has(index) &&
                  this.row_layout !== undefined) ||
                (column > 0 && this.row_layout === undefined),
            })}
            style=${gridAreaStyle}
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

  private calculateRowLayout(row_layout: number[][] | undefined): {
    gridAreaTemplate: string;
    dividedFeatureIndeces: Set<number>;
  } {
    const dividedIndeces: Set<number> = new Set();

    if (row_layout === undefined) {
      return {
        gridAreaTemplate: "unset",
        dividedFeatureIndeces: dividedIndeces,
      };
    }

    let calculatedTemplate = "";
    for (const row of row_layout) {
      let rowTemplate = "";
      for (const feature of row) {
        if (feature < 0 || !Number.isSafeInteger(feature)) {
          rowTemplate += `. `;
          continue;
        }
        rowTemplate += `bottom-feature-${feature - 1} `;
        if (feature !== row[0]) {
          // Add .divided to all features after the first on in a row, if any
          dividedIndeces.add(feature - 1);
        }
      }
      calculatedTemplate += `"${rowTemplate.trim()}"\n`;
    }
    return {
      gridAreaTemplate: calculatedTemplate,
      dividedFeatureIndeces: dividedIndeces,
    };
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
      grid-template-columns: repeat(
        var(--mosaic-feature-columns),
        minmax(0, 1fr)
      );
      gap: var(--ha-card-feature-gap, 12px) var(--feature-column-gap);
      grid-template-areas: var(--mosaic-grid-feature-areas);
      box-sizing: border-box;
      align-content: space-evenly;
    }
    hui-card-feature:last-child {
      grid-column-end: var(--mosaic-last-feature-end);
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
