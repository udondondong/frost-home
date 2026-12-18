# Frost Home

Frost Home is a launcher for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) on LG webOS TVs. It shows up to seven apps at a time, with a clock, optional readings and a row of inputs.

## From morning to late night

Here’s the Balanced layout with the Landscape wallpaper set. The clock and icons pick up colours from each scene. The night and late-night views share a wallpaper, with different accents based on the time.

**Morning · 08:32**

[![Morning over the lake](previews/morning.png)](previews/morning.png)

**Afternoon · 14:32**

[![Afternoon light on the mountains](previews/afternoon.png)](previews/afternoon.png)

**Sunset · 18:32**

[![Sunset with warm accents and sample indoor readings](preview.png)](preview.png)

**Night · 22:32**

[![Night with blue accents](previews/night.png)](previews/night.png)

**Late night · 02:32**

[![Late night with muted violet accents](previews/late-night.png)](previews/late-night.png)

## Weather effects

Choose **Automatic** to follow the weather reported by Glasshouse. You can also pick Rain or Snow, or switch effects off in the gear menu.

| Rain | Snow |
| --- | --- |
| [![Rain over the lake at sunset](previews/rain.png)](previews/rain.png) | [![Snow in the afternoon](previews/snow.png)](previews/snow.png) |

## Music player · personal setup

**The music player is part of my personal setup.** I can pause music or skip tracks from the home screen, even when the music is playing on speakers in another room.

A small service on my TV uses Home Assistant to find the active speaker or Cast group and send it playback commands. I configured it for the speakers in my home. The launcher ZIP alone can’t do that, so I left the controls and the service out of the community download.

![Personal build with playback controls, track, artist and progress below the inputs](previews/music.png)

All screenshots use sample data and the Landscape wallpapers by [@Nutcasey](https://github.com/Nutcasey) from [Glasshouse wallpapers](https://github.com/rorygallagher2024/glasshouse-wallpapers). The wallpapers are separate from the ZIP and code licence.

## Install

1. Use Glasshouse 0.180.0 or later. Download [Frost Home 1.2.1](https://github.com/udondondong/frost-home/releases/download/v1.2.1/frost-home-v1.2.1.zip).
2. In the Glasshouse web dashboard, open **Home → Launchers → Custom**, upload the ZIP and choose Frost Home.
3. Choose your wallpaper and arrange your apps in Glasshouse. Switch back to Glasshouse Home or LG Home from the same tab.

## Customising Home

Select the gear in the bottom right to open **Home settings** over your wallpaper. The panel picks up the colours of the current scene. Use the remote to switch layouts, change how inputs are grouped, show AirPlay or the remote battery, and choose a weather effect. Changes appear on Home as you go.

![Frost Home settings open over the sunset scene, with Balanced layout and Grouped inputs selected](previews/settings.png)

For more control, choose **Advanced settings**. Scan the QR code with a phone on the same network as the TV. It opens that TV’s Glasshouse dashboard and scrolls to **Launcher settings**. Sign in if prompted. You can also go to **Home → Home customisation → Launcher settings** in the web dashboard.

Choose Compact, Balanced or Detailed. The clock, icons and controls pick up colours from the wallpaper. You can override the accent for different times of day. Choose grouped, expandable or compact inputs. Move away from an expanded group to fold it. The selected app grows, and moving past the seventh app brings more into view.

The remote battery indicator depends on Glasshouse supplying a reading from a compatible remote.

## Home information

Home Assistant is optional. Send up to four labelled values through Glasshouse Home Info. Frost Home uses the readings already delivered by Glasshouse. Empty and unavailable values stay hidden.

- **Show home information** turns the readings on or off.
- **Number of readings** defaults to Automatic. Compact hides them, Balanced shows up to two and Detailed shows up to four. Choosing 1 through 4 overrides that limit across layouts.
- **Readings and order** accepts comma-separated labels or positions. If your feed sends Indoor followed by Humidity, enter `Humidity, Indoor` or `2, 1` to reverse them. Enter `Indoor` to keep only that reading. Leave blank to follow the original order. Add new sensors in Home Assistant.

## Compatibility and source

Adapted from [Glasshouse Home at fb50b63](https://github.com/rorygallagher2024/glasshouse/blob/fb50b63d5d050bb70b12e9cadae38f4c793c4f48/server/assets/home.html) under the MIT licence. The launcher uses Glasshouse assets, fonts, APIs and the injected launcher kit. The kit supplies heartbeat readings and keeps the IPTV guide flag current. Glasshouse API changes may affect compatibility.

The preview build ran on an LG OLED with Glasshouse 0.180.0. The release build was tested in Chrome with simulated readings and the Glasshouse launcher kit. Older webOS versions remain untested.

Launcher code is MIT licensed. App names and marks belong to their respective owners. Independent community project.
