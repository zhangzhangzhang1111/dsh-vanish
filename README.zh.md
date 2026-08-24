# dsh-vanish

[English](README.md) | 中文

DeepSeek Harness 的可安装 Vanish 工作区插件。它提供：

- **设置 → 插件 → 插件配置** 中的 Vanish 启用／停用卡片；
- 包含受保护 `VANISH_MCP_TOKEN` 字段的 **Vanish 设置** 页面；
- 会话浏览、模糊搜索、完整分页会话加载和可配置刷新；
- DeepSeek 对话，以及支持模型和模式选择、以 Markdown 格式展示的每日摘要；
- Vanish 凭据变更后的即时重连；
- 对缺少显示名称的 Vanish 会话的兼容处理。

## 安装

```sh
pnpm dsh plugin --profile web add git+https://github.com/zhangzhangzhang1111/dsh-vanish.git
```

安装后重启 Harness Web profile。在插件配置中启用 Vanish，打开 **Vanish 设置**，然后保存 token。Bearer 值始终保留在 Harness Host 中，不会发送到浏览器。

## 移除

```sh
pnpm dsh plugin --profile web remove dsh-vanish
```

## 要求

- 兼容 DeepSeek Harness `0.1.0-rc.5` 的 Web profile
- Vanish MCP 端点位于 `http://127.0.0.1:17477/mcp`

## 许可证

MIT
