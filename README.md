<div align="center">

# Veyra Pixel for Steam

Modern indie-pixel & neo-cartoon RPG theme for [Millennium](https://steambrew.app/) — works out of the box on Linux and Windows.

![Millennium Steam Theme](https://img.shields.io/badge/Millennium-Steam%20Theme-58a6ff?style=flat-square&labelColor=181c28)
![Platform Linux · Flatpak · Windows](https://img.shields.io/badge/Platform-Linux%20%C2%B7%20Flatpak%20%C2%B7%20Windows-4ee2c0?style=flat-square&labelColor=181c28)
![Palettes 5 Built-in + Live Sync](https://img.shields.io/badge/Palettes-5%20Built--in%20%2B%20Live%20Sync-58a6ff?style=flat-square&labelColor=181c28)
[![License: MIT](https://img.shields.io/badge/License-MIT-4ee2c0?style=flat-square&labelColor=181c28)](LICENSE)

[Install](#install) · [Features](#features) · [Settings](#built-in-settings) · [Live Sync](#live-wallpaper-sync-optional) · [Ecosystem](#veyra-ecosystem)

</div>

<p align="center">
  <img src="assets/header.png" alt="Veyra Pixel for Steam" width="100%" />
</p>

## Install

Requires [Millennium](https://steambrew.app/). Clone or extract into your Steam themes directory, restart Steam, and select **Veyra Pixel** under **Steam → Millennium → Themes**:

- **Linux (native):**
  ```bash
  git clone https://github.com/An-deomi/veyra-pixel-steam.git \
    ~/.local/share/Steam/millennium/themes/Veyra-Pixel
  ```
- **Linux (Flatpak):**
  ```bash
  git clone https://github.com/An-deomi/veyra-pixel-steam.git \
    ~/.var/app/com.valvesoftware.Steam/.local/share/Steam/millennium/themes/Veyra-Pixel
  ```
- **Windows:** Clone or unzip into `C:\Program Files (x86)\Steam\steamui\skins\Veyra-Pixel` (or your Millennium `themes` folder).

<details>
<summary><strong>Splash Preview</strong></summary>

<p align="center">
  <img src="assets/splash.png" alt="Veyra Pixel Preview" width="100%" />
</p>

</details>

## Features

- **Indie-Pixel Matte UI:** Flat surfaces, `2px` outlines, notched pixel corners, and vertical Neo-Cartoon shadows (`0px 3px 0px` with push-down press).
- **Zero Win98 Bevels:** Ghost window controls (`-`, `□`, `×`), sleek `8px` matte scrollbars, and clean dividers.
- **Full Client + WebKit:** Covers Library, game details, downloads, modals, context menus, friends/chat, Store, Community, Profile, Workshop, and Market.
- **Segmented 16-Bit Bars:** Achievements and progress bars styled like retro HP/XP bars.
- **5 Built-in Palettes:** Crisp **Dark Blue** default (`#111622` base, `#58a6ff` pixel blue, `#4ee2c0` cyan-mint Play accent) plus 4 static presets.
- **Folder-Agnostic Live Sync:** Optional `js/live-colors.js` polls `css/colors.css` every `1.5s` (only when visible) for zero-restart palette updates.

## Built-in Settings

Open **Steam → Millennium → Themes → Veyra Pixel**:

| Setting | Tab | Options | Default |
| :--- | :--- | :--- | :--- |
| **Color Palette** | Style | `Dark Blue (Default)`, `Midnight Cyan`, `Miku Red`, `Catppuccin Mocha`, `Game Boy Pocket` | `Dark Blue (Default)` |
| **Pixel Font** | Typography | `Pixelify + Silkscreen`, `Full 8-Bit (Silkscreen)`, `CRT Terminal (VT323)`, `System Mono (Offline)` | `Pixelify + Silkscreen` |
| **Background Texture** | Style | `Pixel Grid`, `Solid Flat` | `Pixel Grid` |
| **Hard Pixel Shadows** | Style | `On`, `Off` | `On` |
| **CRT Scanlines** | Effects | `Off`, `Subtle` | `Off` |
| **Live Wallpaper Sync** | Style | `Off`, `On` | `Off` |

> Tip: Pick `System Mono (Offline)` for zero network requests (online font presets fall back to `JetBrainsMono Nerd Font Mono`).

## Live Wallpaper Sync (Optional)

1. Keep **Color Palette** on `Dark Blue (Default)`.
2. Switch **Live Wallpaper Sync** to **`On`** in Millennium theme settings and restart Steam once.
3. Point your color generator at `css/colors.css`:

### Standalone Matugen

Copy `templates/matugen/veyra-pixel-colors.css` to `~/.config/matugen/templates/veyra-pixel-colors.css` and add this block to `~/.config/matugen/config.toml`:

```toml
[templates.veyra-pixel]
input_path = "~/.config/matugen/templates/veyra-pixel-colors.css"
output_path = "~/.local/share/Steam/millennium/themes/Veyra-Pixel/css/colors.css"
```

*(Note: Matugen uses `{{ ... }}` and `<* for ... *>` syntax — on other Matugen versions, replace the `for` loop with explicit `--md-sys-color-*` entries or rely on `--vp-*` variables.)*

### Veyra (Optional One-Click Sync)

Install **Steam (Veyra Pixel)** from **Veyra Settings (`SUPER + Z`) → Theme Studio → App Templates → Catalog**, click **Browse Catalog**, and toggle it **On** *(or via CLI: `python3 ~/.config/quickshell/Scripts/theme/template_catalog.py install veyra-pixel-steam`)*.

## Veyra Ecosystem

| Repository | Description |
| :--- | :--- |
| [veyra-dotfiles](https://github.com/An-deomi/veyra-dotfiles) | Hyprland (Lua) + Quickshell desktop shell & live-themed dotfiles |
| [veyra-plugins](https://github.com/An-deomi/veyra-plugins) | On-demand community desktop widget plugins (9 plugins) |
| [veyra-templates](https://github.com/An-deomi/veyra-templates) | On-demand community app-theming templates (10 templates) |
| **[veyra-pixel-steam](https://github.com/An-deomi/veyra-pixel-steam)** | **Standalone indie-pixel Steam theme for Millennium** |
| [veyra-pixel-cursors](https://github.com/An-deomi/veyra-pixel-cursors) | Animated pixel-art Hyprcursor & XCursor theme (17 shapes, Light & Dark) |
| [rishot](https://github.com/An-deomi/rishot) | Veyra-themed screenshot annotation tool (`SHIFT + Print`) |

## License

Issues and PRs (new palettes, Steam update selector fixes, screenshots) are welcome.
MIT License — see [LICENSE](LICENSE).
