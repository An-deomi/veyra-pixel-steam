# Veyra Pixel

![Veyra Pixel Header](assets/header.png)

A modern **indie-pixel & neo-cartoon RPG** Steam theme for [Millennium](https://steambrew.app/) — zero Windows 98 bevels, crisp flat matte surfaces, notched pixel corners, pure vertical hard-offset shadows, dual accents, segmented HP/XP progress bars, and optional zero-restart live wallpaper syncing.

Ships with a crisp **Dark & Blue** default palette (`#111622` base, `#58a6ff` pixel blue, `#4ee2c0` cyan-mint Play accent) plus built-in static palettes so it looks great out of the box on Linux and Windows.

![Veyra Pixel Preview](assets/splash.png)

## Features

- **Modern Indie-Pixel UI** — Flat matte surfaces, subtle accent-tinted `2px` outlines, notched pixel corners, and pure vertical Neo-Cartoon shadows (`0px 3px 0px` buttons with tactile `translateY(2px)` push-down press).
- **Zero Win98 Bevels** — Ghost window controls (`-`, `□`, `×`), sleek `8px` matte scrollbars, and clean top bar dividers.
- **Full Client + WebKit Coverage** — Library, game details, downloads, settings/modals, context menus, friends/chat, Millennium sidebar, Store, Community, Profile, Workshop, and Market.
- **Segmented 16-Bit Progress Bars** — Achievements and progress bars styled like retro HP/XP bars.
- **Folder-Agnostic Live Wallpaper Sync** — Optional `js/live-colors.js` polls `css/colors.css` relative to the theme folder every `1.5s` (only when visible) so Veyra / Matugen / Pywal changes update Steam live without restarting.

## Built-in Theme Settings

Open **Steam → Millennium → Themes → Veyra Pixel** to toggle:

| Setting | Tab | Options | Default |
| :--- | :--- | :--- | :--- |
| **Color Palette** | Style | `Dark Blue (Default)`, `Midnight Cyan`, `Miku Red`, `Catppuccin Mocha`, `Game Boy Pocket` | `Dark Blue (Default)` |
| **Pixel Font** | Typography | `Pixelify + Silkscreen`, `Full 8-Bit (Silkscreen)`, `CRT Terminal (VT323)`, `System Mono (Offline)` | `Pixelify + Silkscreen` |
| **Background Texture** | Style | `Pixel Grid`, `Solid Flat` | `Pixel Grid` |
| **Hard Pixel Shadows** | Style | `On`, `Off` | `On` |
| **CRT Scanlines** | Effects | `Off`, `Subtle` | `Off` |
| **Live Wallpaper Sync** | Style | `Off`, `On` | `Off` |

> Tip: Online font presets load from Google Fonts with local `JetBrainsMono Nerd Font Mono` fallback. Pick `System Mono (Offline)` for zero network requests.

## Installation

Make sure [Millennium](https://steambrew.app/) is installed, then clone or extract this folder into your Steam Millennium themes directory:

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
- **Windows:**
  Clone or unzip into:
  ```text
  C:\Program Files (x86)\Steam\steamui\skins\Veyra-Pixel
  ```
  *(or your Millennium `themes` folder).*

Then restart Steam and select **Veyra Pixel** under **Steam → Millennium → Themes**.

## Dynamic Wallpaper Sync (Optional)

If you want Steam to follow your desktop wallpaper/colorscheme automatically with **no restarts**:

1. Keep **Color Palette** set to `Dark Blue (Default)`.
2. Switch **Live Wallpaper Sync** to **`On`** in Millennium's theme settings and restart Steam once.
3. Point your rice generator at `css/colors.css` using one of the included templates:

### Veyra (Quickshell)
For [Veyra v2](https://github.com/An-deomi/veyra-dotfiles), install this template in one click from the official [**veyra-templates**](https://github.com/An-deomi/veyra-templates) catalog:

1. Open **Veyra Settings (`SUPER + Z`) → Theme Studio → App Templates → Community Template Catalog**.
2. Click **Browse Catalog**, install **Steam (Veyra Pixel)**, and toggle it **On**.

*(Or via CLI: `python3 ~/.config/quickshell/Scripts/theme/template_catalog.py install veyra-pixel-steam`.)*

### Matugen
Copy `templates/matugen/veyra-pixel-colors.css` to `~/.config/matugen/templates/veyra-pixel-colors.css` and add this to `~/.config/matugen/config.toml`:
```toml
[templates.veyra-pixel]
input_path = "~/.config/matugen/templates/veyra-pixel-colors.css"
output_path = "~/.local/share/Steam/millennium/themes/Veyra-Pixel/css/colors.css"
```
*(Note: Matugen uses `{{ ... }}` and `<* for ... *>` syntax — if you use a different Matugen version, replace the `for` loop with explicit `--md-sys-color-*` entries or rely on the `--vp-*` variables.)*

## Contributing & License

Issues and PRs (new color palettes, Steam client update selector fixes, screenshots) are welcome!
Licensed under the [MIT License](LICENSE).
