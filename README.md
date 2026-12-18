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

## Music player · source preview

The published 1.2.1 ZIP does not include music controls. To try them, download the source from this branch and create a ZIP with only `index.html`, `launcher.json`, `settings.html` and `LICENSE` at the root. Upload it under **Home → Launchers → Custom**. Keep `bridge.cjs` separate.

When music starts on a supported speaker, Frost Home shows the title, artist and progress below the inputs. Use the remote to pause, resume or skip tracks when the speaker supports those controls.

![Playback controls, track, artist and progress below the inputs](previews/music.png)

### Set up music controls

Music is off by default. It requires the **Home Assistant integration in Glasshouse** and a separate [Frost speaker bridge](bridge.cjs) on the TV. The launcher ZIP alone cannot control speakers. You can use the rest of Frost Home without either dependency.

1. Connect Glasshouse to Home Assistant. In Home Assistant, play a track and check that the speaker or group reports the track title and supports playback controls. If a group is missing, add its media player to the Glasshouse Home Assistant bar with controls enabled.
2. On a rooted TV with the Glasshouse server installed, the bridge uses the existing Glasshouse connection. It needs the server’s internal `haentity` and `habar` modules and the local dashboard on port 8080. Keep Home Assistant credentials out of the launcher. The bridge can discover speaker entities outside the bar and excludes TVs and entries with controls disabled.
3. For a temporary test, copy `bridge.cjs` to its own folder on the TV and run `node bridge.cjs` there over SSH. Skip this step if the matching bridge is already running. It listens only on the TV’s loopback address on port 18473. Keep the session open while testing. Ctrl+C stops the test service.
4. Open **Home settings → Music player** and switch it on. Choose a mode and use Left or Right to select a device when prompted.

- **Automatic** follows an active group first, then an individual speaker.
- **Preferred group** lets you identify a group by name even if Home Assistant reports it as a speaker. When it stops playing, Automatic takes over.
- **Specific speaker** follows only the selected device. The player stays hidden when that speaker is idle.

If you see **Service offline**, check the bridge and reopen Home settings. If you see **No speakers**, check the Home Assistant connection and the speaker permissions. Switching off the player hides the controls and leaves your music playing.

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

The new speaker modes have been tested with simulated speakers. Testing on a physical TV is still pending.

Launcher code is MIT licensed. App names and marks belong to their respective owners. Independent community project.
