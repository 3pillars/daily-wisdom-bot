# Daily Wisdom Bot - Specification

## 1. Goal
每天自动推送励志名言 + 有趣市场趣闻给用户

## 2. User Stories
- 作为用户，我希望每天早上收到一句励志名言
- 作为用户，我希望偶尔收到有趣的市场小知识  
- 作为用户，我希望可以调整接收时间

## 3. Acceptance Criteria
- [ ] 每天上午9点自动发送
- [ ] 内容包含中英文
- [ ] 可以通过命令调整时间
- [ ] 可以在Telegram和WhatsApp发送

## 4. Tech Stack
- Node.js
- OpenClaw (for cron + messaging)
- Git for version control

## 5. Phases
1. Phase 1: Quote API integration
2. Phase 2: OpenClaw cron job setup
3. Phase 3: Multi-channel support (Telegram, WhatsApp)
4. Phase 4: Testing & deployment

## 6. Success Criteria
- [ ] 每天自动发送成功
- [ ] 内容正确格式化
- [ ] 无报错运行30天
