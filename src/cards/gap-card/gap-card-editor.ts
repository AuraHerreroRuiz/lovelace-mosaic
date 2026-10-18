import { html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { HomeAssistant, LovelaceCardEditor } from "../../ha";
import setupCustomlocalize from "../../localize";
import { GAP_CARD_EDITOR_NAME } from "./const";

@customElement(GAP_CARD_EDITOR_NAME)
export class EntityCardEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass!: HomeAssistant;

  public setConfig(): void {
    // No config necessary
  }

  protected render() {
    const customLocalize = setupCustomlocalize(this.hass);

    return html`
      <p>${customLocalize("editor.card.empty.no_config_options")}</p>
    `;
  }
}
