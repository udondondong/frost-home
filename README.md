# Frost Home

A lightweight, translucent launcher for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) on LG webOS TVs.

![Frost Home at sunset with YouTube focused and no input highlighted](preview.png)

*Preview of the main branch with sample data and the evening Landscape wallpaper by [@Nutcasey](https://github.com/Nutcasey) from [Glasshouse wallpapers](https://github.com/rorygallagher2024/glasshouse-wallpapers). The photo is not bundled in the ZIP or covered by the code license. Frost Home uses your own Glasshouse wallpaper and device lists.*

## Install

1. Download **frost-home-v1.0.4.zip** from [Releases](https://github.com/udondondong/frost-home/releases/tag/v1.0.4).
2. In the Glasshouse dashboard, open **Home → Launchers → Custom** and upload the ZIP. Select Frost Home.
3. To switch back, choose Glasshouse Home or LG Home on the same tab. No server files need replacing.

## Make it yours

With the preview build on Glasshouse 0.180.0 or later, open **Home → Home customisation → Launcher settings**. You can match colours to the wallpaper, choose small, standard or large icons, switch between a glass and solid clock, and turn selection animation on or off. Saving updates the screen without reloading. With animation off, the selected tile still grows instantly. These controls require the preview's `launcher.json` alongside `index.html` at the root of the ZIP. The 1.0.4 release predates these controls.

The preview uses `Glasshouse.onBeat` for Home Info, the board, news and remote battery. `Glasshouse.setIptv` keeps the guide or player visible as the current source. A read-only listener picks up extra fields such as wallpaper revisions and weather attribution from the same response. Older kits use the previous heartbeat integration and default appearance.

On the main branch, the clock, icons and labels pick up colours from each wallpaper when it loads. The same picture looks softer at night. Frost Home samples a small copy on the TV and uses a time-of-day palette if the picture can't be sampled. This feature isn't in the 1.0.4 ZIP.

Choose your wallpaper in Glasshouse. Try the Landscape set with 35% darkening and motion off. Keep the clock on and put Apps first for the layout shown above. You can reorder apps and inputs in the dashboard. The launcher uses its own standard view with a left-aligned clock, icon tiles and no Last opened panel. Common apps have monochrome symbols, others use their first letter. If you have two similar apps, renaming them with distinct initials can help.

The Apps row shows at most seven icons at rest. Apps and Inputs fade into the wallpaper at the edges as you scroll. Move right past the seventh to reach more apps, or left to return. Use the arrow keys to navigate and OK to open a tile. The selected tile grows. Static highlights avoid live blur and SVG refraction. The clock and app symbols still use SVG.

Home Assistant is optional. To show indoor readings, configure Home Info in Glasshouse and send your values through its Home Assistant integration. No credentials or readings are bundled. The launcher uses the local Glasshouse APIs and shares its layout settings, so changes made through the built-in arrangement controls can affect other views.

## Compatibility and source

Adapted from [Glasshouse Home at fb50b63](https://github.com/rorygallagher2024/glasshouse/blob/fb50b63d5d050bb70b12e9cadae38f4c793c4f48/server/assets/home.html) under the MIT license. The complete launcher source is in index.html. It relies on the host's Home assets, fonts, dashboard APIs and injected launcher kit. It is not a standalone web page. Internal API changes in other versions may affect compatibility.

Version 1.0.4 was tested locally in Chrome with the Glasshouse launcher kit, sample data and simulated gradient fallback. The previous custom ZIP was installed and tested in the Glasshouse 0.178.0 emulator configured for webOS 11.2. The earlier integrated design also ran on an LG OLED TV. The packaged version has not been tested on physical hardware or older webOS releases.

Launcher code is MIT licensed. App names and marks belong to their respective owners. Independent community project.
