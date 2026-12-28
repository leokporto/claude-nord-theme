[Leia em português](README.pt-BR.md)

# nord-theme

A color theme for Claude Desktop based on the [Nord](https://www.nordtheme.com) palette. It only changes colors: the layout, fonts and spacing stay the app's own. It comes in dark (default) and light variants.

![Claude Desktop with the dark Nord theme](docs/nord-dark.png)

## Install

In Claude Desktop: click **+** next to the message box, open **Plugins**, choose **Add marketplace**, enter `leokporto/claude-nord-theme` and click **Add plugin**.

At the prompt of a Claude Code session in the terminal:

```
/plugin install nord-theme --marketplace leokporto/claude-nord-theme
```

Or straight from your shell:

```
claude plugin install nord-theme --marketplace leokporto/claude-nord-theme
```

The terminal and editors don't draw themes: the colors show up in the app.

## Use

| Command | What it does |
|---|---|
| `/nord dark` | Dark Nord (default) |
| `/nord light` | Light Nord |
| `/nord auto` | Follows the app's mode |
| `/nord off` | Turns the theme off |

Your choice is saved on each machine.

## Contrast

Text colors were lightened (dark) or darkened (light) to aim for 4.5:1. Some cases in dark stay below that: the app's fixed colored labels, highlighted text, badges inside menus, and code highlighting, which uses the app's own `nord` theme.

## Credits

The palette comes from the Nord project. This is an unofficial theme, not affiliated with Nord or Anthropic.
