# dsh-vanish

English | [中文](README.zh.md)

Installable Vanish workspace plugin for DeepSeek Harness. It adds:

- a Vanish enable/disable card under **Settings → Plugins → Plugin configuration**;
- a **Vanish settings** section with a protected `VANISH_MCP_TOKEN` field;
- conversation browsing, fuzzy search, complete paginated session loading, and configurable refresh;
- DeepSeek chat and Markdown-formatted daily summaries with model and mode selection;
- immediate reconnection after the Vanish credential changes;
- compatibility with Vanish conversations whose display name is missing.

## Install

```sh
pnpm dsh plugin --profile web add git+https://github.com/zhangzhangzhang1111/dsh-vanish.git
```

Restart the Harness Web profile after installation. Enable Vanish in plugin configuration, open **Vanish settings**, and save the token there. The bearer value stays on the Harness Host and is never sent to the browser.

## Remove

```sh
pnpm dsh plugin --profile web remove dsh-vanish
```

## Requirements

- DeepSeek Harness `0.1.0-rc.5` compatible Web profile
- Vanish MCP endpoint at `http://127.0.0.1:17477/mcp`

## License

MIT
