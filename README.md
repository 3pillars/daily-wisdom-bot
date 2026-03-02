# Daily Wisdom Bot

每天自动推送励志名言 + 市场趣闻

## 功能
- 每日自动发送（中英文名言）
- 市场趣闻
- 基于日期自动轮换

## 设置

```bash
cd ~/projects/daily-wisdom-bot
npm init -y
```

## 测试

```bash
node bot.js
```

## Cron Job

已在 OpenClaw 中设置：
- 每天上午 9:00 (PST)
- 发送到 Telegram

## 添加更多名言

编辑 `quotes.js` 文件添加更多名言。
