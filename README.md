# Frost Home

Frost Home is a launcher for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) on LG webOS TVs. It shows up to seven apps at a time, with a clock, optional readings and a row of inputs.

![Frost Home in Balanced mode with a console connected and sample weather and indoor readings](preview.png)

The preview uses sample data and the evening Landscape wallpaper by [@Nutcasey](https://github.com/Nutcasey) from [Glasshouse wallpapers](https://github.com/rorygallagher2024/glasshouse-wallpapers). The photo is separate from the ZIP and code licence.

## Install

1. Use Glasshouse 0.180.0 or later. Download [frost-home-v1.2.0.zip](https://github.com/udondondong/frost-home/releases/download/v1.2.0/frost-home-v1.2.0.zip).
2. In the Glasshouse web dashboard, open **Home → Launchers → Custom**, upload the ZIP and choose Frost Home. You can also install it from Community launchers once the update is listed.
3. Choose your wallpaper and arrange your apps in Glasshouse. Switch back to Glasshouse Home or LG Home from the same tab.

## Settings

Select the gear in the bottom right for quick changes. **Advanced settings** displays a QR code for the TV's web dashboard. Scan it from the same network. Sign in if prompted. The shortcut waits for Launcher settings to load and scrolls there once. If it cannot open, use **Home → Home customisation → Launcher settings** in your usual Glasshouse dashboard.

Choose Compact, Balanced or Detailed. The clock, icons and controls pick up colours from the wallpaper. You can override the accent for different times of day. Choose grouped, expandable or compact inputs. Move away from an expanded group to fold it. The selected app grows, and moving past the seventh app brings more into view.

Weather comes from Glasshouse. Choose automatic effects, rain or snow, or disable effects to reduce animation. The remote battery indicator depends on Glasshouse supplying a reading from a compatible remote.

## Home information

Home Assistant is optional. Send up to four labelled values through Glasshouse Home Info. Frost Home uses the readings already delivered by Glasshouse. Empty and unavailable values stay hidden.

- **Show home information** turns the readings on or off.
- **Number of readings** defaults to Automatic. Compact hides them, Balanced shows up to two and Detailed shows up to four. Choosing 1 through 4 overrides that limit across layouts.
- **Readings and order** accepts comma-separated labels or positions. If your feed sends Indoor followed by Humidity, enter `Humidity, Indoor` or `2, 1` to reverse them. Enter `Indoor` to keep only that reading. Leave blank to follow the original order. Add new sensors in Home Assistant.

## Optional music controls

Leave **Music player** off on a standard installation. It requires a separate compatible service running on the TV at `http://127.0.0.1:18472`. This release contains the launcher only. The service must supply the active speaker via `GET /player` and accept `POST /playback/{entity_id}/{action}`. Enabling this option alone does not connect Glasshouse to speakers.

## Compatibility and source

Adapted from [Glasshouse Home at fb50b63](https://github.com/rorygallagher2024/glasshouse/blob/fb50b63d5d050bb70b12e9cadae38f4c793c4f48/server/assets/home.html) under the MIT licence. The launcher uses Glasshouse assets, fonts, APIs and the injected launcher kit. The kit supplies heartbeat readings and keeps the IPTV guide flag current. Glasshouse API changes may affect compatibility.

The preview build ran on an LG OLED with Glasshouse 0.180.0. The release build was tested in Chrome with simulated readings and the Glasshouse launcher kit. Older webOS versions remain untested.

Launcher code is MIT licensed. App names and marks belong to their respective owners. Independent community project.
