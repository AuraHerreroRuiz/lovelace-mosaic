# 🪟 Mosaic

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/J3J615QWDT)

Mosaic is a collection of cards meant to fit in with [Tile cards](https://www.home-assistant.io/dashboards/tile/) and other cards in their style, while being much more customizable.

## Cards

🛠️ --WIP--

## Installation

Use the following link:

[![Open your Home Assistant instance and open a repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=AuraHerreroRuiz&repository=lovelace-mosaic&category=plugin)

### Manually

To install Mosaic manually, the repository has to be added in the marketplace.

1. Open the marketplace in Home Assistant
2. "Add from link" and paste `https://github.com/AuraHerreroRuiz/lovelace-mosaic`
3. Search for Mosaic
4. Click the Download button

### Minimum version

Mosaic requires Home Assistant 2026.9 or greater.

## Credits

### Mushroom

Mosaic started as a fork of the amazing [Mushroom](https://github.com/piitaya/lovelace-mushroom) collection of cards.

The Mushroom cards themselves are [essentially deprecated](https://github.com/piitaya/lovelace-mushroom/issues/1771), while the Template Card from the set was converted to match the Tile card.

However using the modern Mushroom Template Card brings these problems:

- The Tile card was too simple for some cases.
- The Mushroom Template Card lacks features and QOL, it's not a true "Advanced Tile Card", but for migrating from Mushroom to Tile.
- Having Mushroom installed means having both the old Mushroom cards (16), and the new Tile ecosystem card and badge in the card picker, when you are meant to migrate from one to the other.
- The current repository moves slower, and is not focused on the Tile ecosystem compatible cards (most PRs and fixes are about the Mushroom cards)

Without Mushroom and Tile cards ([both mainly contributed to the HA community by piitaya](https://github.com/home-assistant/frontend/pull/14085)) Mosaic wouldn't have been possible.
