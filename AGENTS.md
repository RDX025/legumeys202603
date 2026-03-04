# PROJECT KNOWLEDGE BASE

**Generated:** 2026-03-04

## OVERVIEW
幼儿园豆类植物教育应用 - React前端 + Express后端，支持植物学知识、药材知识、活动管理

## STRUCTURE
```
kindergarten-legume-app/
├── client/           # React前端
│   ├── src/
│   │   ├── pages/    # 页面组件
│   │   ├── components/  # 通用组件
│   │   └── App.js
├── server/           # Express后端
│   ├── routes/       # API路由
│   ├── models/       # Mongoose模型
│   └── server.js    # 入口文件
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| 数据模型 | server/models/ | Content.js, User.js |
| 内容API | server/routes/content.js | ⚠️ 硬编码MOCK_DATA |
| 认证API | server/routes/auth.js | JWT认证 |
| 前端页面 | client/src/pages/ | Home, Activities, Ecology, Medicine |

## CONVENTIONS
- 前端: React Hooks, 函数组件
- 后端: Express + Mongoose (当前未连接DB)
- API: RESTful风格 `/api/content`, `/api/auth`

## ANTI-PATTERNS (THIS PROJECT)
- **数据硬编码**: `content.js` 使用 `MOCK_DATA`，未连接MongoDB
- **MongoDB已安装但未启用**: `server.js` 中 mongoose.connect 被注释

## COMMANDS
```bash
cd kindergarten-legume-app
npm install
# 启动后端
cd server && npm start
# 启动前端
cd client && npm start
```

## NOTES
- 当前: 硬编码数据 → MongoDB未连接
- 需修改: 取消注释 `server/server.js` 中 mongoose.connect，启用数据库
- Content模型已定义但未被使用
