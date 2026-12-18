# Frost Home

Frost Home is a launcher for [Glasshouse](https://github.com/rorygallagher2024/glasshouse) on LG webOS TVs. It shows up to seven apps at a time, with a clock, optional readings and a row of inputs.

## From morning to late night

The Balanced layout picks up colours from the Landscape wallpapers. Each scene shows its primary and accent colours above the screen. Night and late night share the same photo, with the accent shifting from blue to soft violet.

[![Frost Home from morning to late night, with primary and accent colour swatches and hex codes for each of the five scenes](five-scenes.png)](five-scenes.png)

## Weather effects

Snow settles gradually on app icons and the music progress line. Choose **Automatic** to follow the weather reported by Glasshouse. You can also pick Rain or Snow, or switch effects off in the gear menu.

| Rain | Snow |
| --- | --- |
| [![Rain over the lake at sunset](previews/rain.png)](previews/rain.png) | [![Snow in the afternoon](previews/snow.png)](previews/snow.png) |

## Music player

![Playback controls, track, artist and progress below the inputs](previews/music.png)

The optional music player needs Glasshouse launcher kit 6 or later and Home Assistant. It starts off. Earlier kits hide the music controls and keep the rest of Home available.

1. Connect Glasshouse to Home Assistant. Add each speaker or group you want to control to the **Home Assistant bar** in Glasshouse and allow playback controls. Add the group itself if you want to control the whole group.
2. Open the gear in Frost Home and turn on **Music player**. Pick a mode with Left or Right.
3. Play a track that reports a title. Frost Home shows its title and artist, with a progress line when timing is available. Play, pause and skip depend on the controls the player reports.

- **Automatic** favours an active group, then an individual player.
- **Preferred group** follows the chosen player while it plays, even when it reports no group members. Otherwise it falls back to Automatic.
- **Specific speaker** follows only the selected player.

**Speaker name** in the gear menu shows the playback destination below the progress line by default. Switch it off to hide the label.

Only bar entries appear in the picker. A group member listed in track details needs its own bar entry for individual control. Home Assistant may report a track change a few seconds late. Switching the player off hides it and leaves playback alone.

If no players appear, check the bar and your Home Assistant connection. If controls fail, check the permissions for that bar entry. No additional TV service or SSH setup is needed.

All screenshots use sample data and the Landscape wallpapers by [@Nutcasey](https://github.com/Nutcasey) from [Glasshouse wallpapers](https://github.com/rorygallagher2024/glasshouse-wallpapers). The wallpapers are separate from the ZIP and code licence.

## Install

1. Use Glasshouse 0.180.0 or later. Download [Frost Home 1.2.2](https://github.com/udondondong/frost-home/releases/download/v1.2.2/frost-home-v1.2.2.zip).
2. In the Glasshouse web dashboard, open **Home → Launchers → Custom**, upload the ZIP and choose Frost Home.
3. Choose your wallpaper and arrange your apps in Glasshouse. Switch back to Glasshouse Home or LG Home from the same tab.

## Customising Home

Select the gear in the bottom right to open **Home settings** over your wallpaper. The panel picks up the colours of the current scene. Use the remote to switch layouts, change how inputs are grouped, show AirPlay or the remote battery, and choose a weather effect. Changes appear on Home as you go.

For the Landscape set, choose **Wallpaper → Automatic** to follow the TV clock, or select Morning, Afternoon, Sunset, Night or Late night. The clock keeps the current time. Glasshouse controls whether wallpapers crossfade.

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

Native playback has been tested with simulated speakers using launcher kit 6. Physical speaker testing is pending.

Launcher code is MIT licensed. App names and marks belong to their respective owners. Independent community project.
