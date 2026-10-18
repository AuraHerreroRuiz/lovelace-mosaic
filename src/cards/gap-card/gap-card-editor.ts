import { html, LitElement } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { HomeAssistant, LovelaceCardEditor } from "../../ha";
import setupCustomlocalize from "../../localize";
import { HaFormSchema } from "../../utils/form/ha-form";
import { GAP_CARD_EDITOR_NAME } from "./const";
import { GapCardConfig } from "./gap-card-config";

const SCHEMA: HaFormSchema[] = [
  {
    name: "description",
    type: "constant",
  },
];

@customElement(GAP_CARD_EDITOR_NAME)
export class EntityCardEditor
  extends LitElement
  implements LovelaceCardEditor
{
  @property({ attribute: false }) public hass!: HomeAssistant;

  @state() private _config?: GapCardConfig;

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
