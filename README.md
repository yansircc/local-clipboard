# Temporary Clipboard - 局域网剪贴板应用

一个基于 Cloudflare Workers 的现代剪贴板应用，专为局域网环境设计，支持文本复制、编辑和管理。集成了 React、Hono、Drizzle ORM 和完整的类型安全体系。

## 🚀 特性

- **📋 剪贴板功能**: 文本输入、保存、复制、编辑和删除
- **🌐 局域网访问**: 完美适配家庭/办公室局域网环境
- **⚡ 边缘优先**: 基于 Cloudflare Workers，享受全球边缘网络的性能优势
- **🔒 类型安全**: 从数据库到 API 到前端的端到端类型安全
- **🏗️ 模块化架构**: 清晰的模块化设计，易于扩展和维护
- **🤖 自动化代码生成**: 一键生成 CRUD 模块、API 客户端和类型定义
- **🎨 现代技术栈**: React 19 + TypeScript + Vite + TanStack Router
- **📖 API 文档**: 自动生成 OpenAPI 文档和交互式 UI
- **🔄 实时同步**: 支持多用户同时使用剪贴板功能

## 📋 前置要求

- [Bun](https://bun.sh/) - 推荐使用最新版本
- [Cloudflare 账号](https://dash.cloudflare.com/sign-up)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) - 会随 bun install 自动安装

## 🛠️ 快速开始

### 1. 安装依赖

```bash
bun install
```

### 2. 环境配置

创建 `.dev.vars` 文件（用于本地开发）：

```env
# 环境标识
ENVIRONMENT=development
```

> 💡 **注意**: 本剪贴板应用无需身份认证，所有功能都是公开的，适合局域网环境使用。

### 3. 数据库设置

```bash
# 生成数据库迁移
bun run db:generate

# 应用迁移到本地数据库
bun run db:push:local
```

### 4. 启动开发服务器

```bash
bun run dev
```

访问 http://localhost:5173 或 http://localhost:5174 查看应用

## 📋 剪贴板功能

### 主要功能
- **📝 文本输入**: 大文本框输入任意剪贴板内容
- **💾 一键保存**: 保存文本到云端剪贴板
- **📋 复制到剪贴板**: 点击即可复制到系统剪贴板
- **✏️ 在线编辑**: 直接编辑已保存的内容
- **🗑️ 删除管理**: 清理不需要的剪贴板项
- **🕐 时间戳**: 显示每个剪贴板项的创建时间

### 使用场景
- 📱 **手机到电脑**: 在手机上复制文本，电脑上粘贴
- 💻 **电脑到手机**: 在电脑上复制，手机上使用
- 🏠 **家庭共享**: 家庭成员之间快速分享链接、文本等
- 🏢 **办公协作**: 办公室内快速分享代码片段、文档内容
- 📚 **学习笔记**: 临时保存学习资料、引用等内容

## 🏗️ 项目结构

```
src/
├── client/               # React 前端应用
│   ├── components/       # UI 组件
│   │   └── clipboard/    # 剪贴板相关组件
│   ├── hooks/           # 自定义 Hooks 和 API 集成
│   ├── lib/             # 客户端工具库
│   └── routes/          # 页面路由（TanStack Router）
├── server/              # Hono 后端应用
│   ├── config/          # 配置文件
│   ├── core/            # 核心功能（模块加载、错误处理）
│   ├── db/              # 数据库表结构和迁移
│   ├── lib/             # 服务端工具库
│   ├── middleware/      # 中间件
│   ├── modules/         # 功能模块（每个模块独立）
│   │   ├── clipboard/   # 剪贴板模块
│   │   ├── hello/       # 示例模块
│   │   └── todo/        # 示例 Todo 模块
│   ├── routes/          # 路由配置
│   ├── schemas/         # Zod 验证模式
│   └── types/           # TypeScript 类型定义
└── generated/           # 自动生成的代码
    └── rpc-client.ts    # 类型安全的 RPC 客户端
```

## 🔧 常用命令

### 开发命令

```bash
bun run dev              # 启动开发服务器
bun run build            # 构建生产版本
bun run typecheck        # TypeScript 类型检查
bun run lint             # 代码检查
bun run lint:fix         # 自动修复代码问题
bun run test             # 运行测试（使用 Vitest）
```

> ⚠️ **注意**: 请使用 `bun run test` 而不是 `bun test`。本项目使用 Vitest 配合 Cloudflare Workers 进行测试，需要特殊配置。

### 代码生成

```bash
# 生成新的 CRUD 模块（推荐）
bun run scaffold:module <模块名>

# 生成 API 客户端和类型
bun run gen:api

# 生成路由类型
bun run gen:routes

# 生成 Cloudflare 绑定类型
bun run gen:types
```

### 数据库管理

```bash
bun run db:generate      # 生成迁移文件
bun run db:push:local    # 应用迁移到本地
bun run db:push:remote   # 应用迁移到生产
bun run db:studio        # 打开数据库管理界面
```

## 📦 创建新模块

使用脚手架快速创建新模块：

```bash
bun run scaffold:module notes  # 例如：创建笔记模块
```

这会自动生成：
- ✅ 完整的 CRUD 处理器
- ✅ RESTful API 路由
- ✅ RPC 路由（类型安全）
- ✅ 数据库表结构
- ✅ Zod 验证模式
- ✅ OpenAPI 文档
- ✅ 单元测试文件

生成后需要：
1. 运行 `bun run db:generate` 生成迁移
2. 运行 `bun run db:push:local` 应用迁移
3. 运行 `bun run gen:client` 更新 RPC 客户端类型

## 📋 API 端点

### 剪贴板 API
```bash
# 获取所有剪贴板项
GET /api/clipboard

# 创建新剪贴板项
POST /api/clipboard
Body: { "content": "你的文本内容" }

# 获取特定剪贴板项
GET /api/clipboard/:id

# 更新剪贴板项
PUT /api/clipboard/:id
Body: { "content": "更新后的内容" }

# 删除剪贴板项
DELETE /api/clipboard/:id
```

## 🔐 关于身份认证

**本剪贴板应用无需身份认证**，所有功能都是公开的，适合局域网环境使用。

项目底层集成了 Better Auth 框架，如果您需要为其他功能添加认证，可以参考以下配置：

1. 在 [Discord Developer Portal](https://discord.com/developers/applications) 创建应用
2. 添加重定向 URL：`http://localhost:5173/api/auth/callback/discord`
3. 将 Client ID 和 Secret 添加到 `.dev.vars`

支持的认证功能：
- Discord OAuth 登录
- JWT 令牌
- 会话管理（7天有效期）
- 路由保护（可选择性启用）

## 📝 API 文档

启动开发服务器后，访问 http://localhost:5173/api/docs 查看：
- 交互式 API 文档（Scalar UI）
- 在线测试 API 端点
- 查看请求/响应模式

## 🚀 部署到 Cloudflare

### 1. 创建 D1 数据库

```bash
wrangler d1 create my-app-db
```

将输出的数据库 ID 更新到 `wrangler.jsonc`：

```jsonc
"d1_databases": [
    {
      "binding": "DB",
      "database_name": "your-database-name",
      "database_id": "your-database-id",
      "migrations_dir": "src/server/db/migrations"
    }
  ]
```

### 2. 设置生产环境变量

```bash
# 设置环境标识（可选）
wrangler secret put ENVIRONMENT

# 如果需要启用认证功能：
# 设置 Better Auth 密钥
wrangler secret put BETTER_AUTH_SECRET

# 设置 Discord OAuth
wrangler secret put DISCORD_CLIENT_ID
wrangler secret put DISCORD_CLIENT_SECRET
```

### 3. 部署应用

```bash
# 应用数据库迁移到生产环境
bun run db:push:remote

# 构建并部署
bun run build
bun run deploy
```

## 🎯 最佳实践

### 剪贴板使用
- 内容长度建议在 10,000 字符以内
- 定期清理不需要的剪贴板项
- 重要内容建议备份到其他地方
- 支持换行符和特殊字符

### 模块开发
- 每个功能模块保持独立，包含自己的处理器、路由和测试
- 使用 `APIBuilder` 创建路由，自动获得验证和文档
- 遵循 RESTful 设计原则

### 类型安全
- 数据库模式是类型的唯一来源
- 使用 `drizzle-zod` 从数据库模式生成验证
- 通过 Hono RPC 客户端实现类型安全的 API 调用

### 错误处理
- 使用 `HTTPException` 处理标准 HTTP 错误
- 自定义错误继承 `APIError` 类
- 全局错误处理器确保一致的错误格式

### 性能优化
- 利用 Cloudflare Workers 的边缘计算能力
- 使用 Vite 的代码分割优化包大小
- 实施适当的缓存策略

### 局域网部署
- 确保防火墙允许 Cloudflare Workers 访问
- 考虑设置自定义域名便于记忆
- 监控使用量避免超出免费额度

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT