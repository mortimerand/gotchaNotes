# gotchaNotes 项目指南

## 项目现状

当前仓库已建立 Next.js 15、React 19、TypeScript 与 Tailwind CSS 基础框架，产品名统一为 **gotchaNotes**。已实现首页及笔记、实验室、图库、标签、搜索、管理入口等基础路由，以及响应式顶部导航、初始分类、空状态、网格/列表视图切换和生产容器配置。笔记使用 `content/notes/` 中的 Markdown 文件发布，支持详情页、GFM 表格、正文检索和站点地图；配套图片位于 `public/assets/notes/`。这两个内容路径由本地 `.gitignore` 排除，不纳入公开仓库。当前尚未接入数据库、管理员认证或浏览器端内容管理功能。

```text
app/                           # Next.js App Router 页面与元数据
components/                    # 导航、卡片、搜索和空状态组件
features/                      # 分类、笔记、图片和 Demo 数据及交互
content/notes/                 # 已发布 Markdown 笔记与 YAML 元数据
public/assets/                 # 品牌、界面图标、植物插画与笔记图片
deploy/                        # 生产 Compose 与 Nginx 反代片段
docs/
├── design.png                 # 首页、笔记列表、笔记编辑器、实验室的界面设计稿
└── gotchaNotes_PRD_开发指南.md # V1.0 产品需求、技术架构、DDL 参考与部署指南
Dockerfile                     # Node 22 Alpine 多阶段 standalone 镜像
compose.yaml                   # 本地 Web + PostgreSQL 环境
```

生产环境已于 2026-12-25 部署到 `https://trichubby.cn/`，使用 `gotchanotes-app-1` 容器、宿主机 `127.0.0.1:3001` 和现有 PostgreSQL 中的独立 `gotchanotes` 数据库。实际服务器信息见本地忽略的 `docs/服务器情况.md` 与 `deploy/servers.yml`，不得提交这两个文件或真实 `.env`。

需求与业务规则以 `docs/gotchaNotes_PRD_开发指南.md` 为主要依据，布局与视觉以 `docs/design.png` 为参考；修改已实现的功能或架构后，应同步更新本文和相关文档。

## 项目概览

gotchaNotes 是公开访问的个人知识库与技术实验室，统一管理：

- Markdown 笔记：导入、编辑、预览、发布、归档、分类、标签和搜索。
- 独立图片资源：上传、元数据、分类标签、跨笔记复用、引用检查和下载。
- Demo 项目：登记、封面、标签、iframe 嵌入、新窗口打开或外部链接。
- 单管理员后台：公开访客只读，管理员负责全部内容维护。

V1 明确不包含多人协同、复杂评论、多租户、任意代码仓库的云端自动构建、Kubernetes、微服务或消息队列集群。目标运行环境为单机 2 核 2GB 云服务器，强调低资源占用、数据可迁移和可回滚。

核心产品约束：

- 首页只提供分类、最近更新和实验室项目等功能性内容，不写宣传口号或欢迎语，不展示虚构数据。
- 学科和分类由数据维护，不能写死为数据库枚举或前端条件分支。
- Markdown 是笔记正文的规范存储格式，编辑器内部 JSON 不能成为唯一数据源。
- 图片独立于笔记存储和建模，同一图片可被多篇笔记引用。
- 公开访问权限必须由服务端根据发布状态控制，不能仅靠前端隐藏。

## 规划技术栈与运行时架构

PRD 推荐的技术栈：

| 层级 | 规划方案 |
| --- | --- |
| Web | Next.js、React、TypeScript，统一公开页面、管理后台和 API |
| UI | Tailwind CSS、shadcn/ui |
| 编辑器 | Tiptap（ProseMirror）与 Markdown 转换 |
| Markdown | remark / rehype；原始 HTML 默认禁用，启用时必须严格消毒 |
| 数据库 | PostgreSQL 16/17，使用关系查询、全文检索和 JSONB |
| ORM | Prisma 或 Drizzle，二者尚未最终选定 |
| 文件 | V1 使用宿主机持久化目录，通过 Docker bind mount 挂载；数据库只保存元数据和 storage key |
| 代理 | Caddy 或 Nginx，二者尚未最终选定，生产环境只运行一个 |
| 部署 | Docker Compose，模块化单体，单机多容器 |

逻辑请求链路为：浏览器经 HTTPS 访问反向代理，再进入 Next.js Web 应用；应用访问独立的 PostgreSQL 容器和持久化图片目录。Demo 原则上部署为外部静态站点或独立服务，主站只保存 URL 与展示配置。

V1 不引入 Redis、独立搜索引擎或消息队列。云服务器只拉取并运行已构建镜像，不承担应用编译、批量图像处理或不受控 Demo 代码执行。

## 规划代码组织

项目采用以下 Next.js 结构；`api`、`auth`、`lib`、`prisma`、`scripts` 等目录随对应功能实施：

```text
app/
├── (public)/          # 首页、笔记、图库、实验室等公开路由
├── admin/             # 管理后台
└── api/               # API 路由
components/            # 通用 UI 组件
features/
├── notes/             # 笔记与编辑器
├── assets/            # 图片和附件
├── demos/             # 实验室项目
├── taxonomy/          # 分类与标签
└── auth/              # 管理员认证
lib/                   # 数据库、认证、存储、校验
prisma/                # 仅在选择 Prisma 时存放 schema 和 migrations
public/
scripts/               # seed、备份辅助脚本
uploads/               # 本地上传目录，必须忽略提交
Dockerfile
compose.yaml
.env.example
```

业务模块按 `notes`、`assets`、`demos`、`taxonomy`、`auth` 划分；通用 UI 与业务功能分开，数据库、认证、存储和输入校验集中放在 `lib`。选择 ORM 后应固定一种方案，所有 schema 变更都通过纳入版本控制的迁移完成。

源码使用 TypeScript 严格模式、双引号、分号和 2 空格缩进，路径别名为 `@/*`。保持现有 App Router、功能模块与组件划分，运行 `npm run typecheck` 和 `npm run lint` 验证变更，不凭空引入第二套框架或基础设施。

## 核心数据与业务约束

PRD 第 7 节给出的是 **DDL 逻辑基线**，不是已落地的迁移。核心表包括 `users`、`categories`、`notes`、`tags`、`assets`、`demos`，以及 `note_tags`、`note_assets`、`asset_tags`、`demo_tags` 关联表；`note_revisions` 为建议预留的版本表。

实现时遵守以下不变量：

- 分类支持层级、排序和停用；分类或标签均是动态数据。删除分类前迁移或解除内容归属。
- `notes.content_md` 保存 Markdown 文本；笔记与图片通过 `note_assets` 建立多对多引用。
- Demo 封面和笔记封面引用 `assets`，不重复保存图片。
- 公开查询同时限制 `status = 'published'` 和 `is_public = true`，并正确处理 `published_at`；草稿、归档内容不得通过公开 URL、搜索或 API 泄漏。
- 时间字段使用 `timestamptz`，应用按 UTC 存储、按用户时区展示。
- `slug` 唯一且发布后保持稳定，修改标题时默认不改已发布 slug。
- 笔记更新使用 `updated_at` 或显式 `version` 做乐观锁，防止单管理员多个标签页相互覆盖。
- 被引用图片默认禁止硬删除；删除笔记不能连带删除仍被其他内容使用的图片。
- 同一图片在同一笔记中可多次出现，引用模型需要支持这种情形。
- 中文全文检索不能假设 PostgreSQL `simple` 配置足够；V1 可结合标题、标签和 `pg_trgm`，后续再评估中文分词。

## 编辑器、文件与 Demo 约定

### Markdown 编辑器

- 可视化、Markdown 源码和预览共享同一份文档，模式切换前同步未保存内容。
- 必须验证 Markdown 往返转换，覆盖图片、表格、代码块、公式等已支持语法；不支持的语法不能静默丢失。
- 支持选择、拖拽和粘贴上传图片，上传后插入稳定资源引用。
- 自动保存草稿，并明确展示保存中、已保存和保存失败状态。
- 导出 Markdown 时同时导出资源清单，并将资源引用重写为可迁移的相对路径。

### 图片资源

- 文件存入持久化 `uploads` 目录，不能放在容器临时层或直接存进数据库。
- 允许 JPEG、PNG、WebP、GIF；SVG 默认禁用，除非经过严格清洗。
- PRD 建议单文件默认上限 10MB，并限制单次数量和请求体总量。
- 同时校验扩展名、MIME 和文件签名，不能信任浏览器声明的 `Content-Type`。
- 磁盘路径使用 UUID 或随机 `storage_key`，不直接使用原始文件名；保存 SHA-256 校验和。
- 图库保留原图比例，列表分页并采用懒加载；缩略图属于可后续实现的优化。

### Demo

- 仅允许管理员配置 HTTPS 运行地址和允许嵌入的来源域名。
- iframe 必须设置 `sandbox`，按实际需要开放 `allow-scripts`、`allow-same-origin`、`allow-forms` 等能力。
- 被嵌入站点需通过 CSP `frame-ancestors` 允许主站；主站的 frame 相关响应头也应按实际页面策略配置。
- 需要后端计算的 Demo 独立部署，隔离权限、资源和网络。

## 页面与视觉规范

设计稿和 PRD 共同确定以下方向：

- 使用顶部主导航，首页、笔记、实验室、图库、标签、搜索和管理入口保持一致；固定左侧栏只作为内容页的局部导航。
- 内容最大宽度为 1280px，桌面优先，平板减少列数，手机折叠顶部菜单。
- 主色为暖陶土 `#A65F3F`，悬停与深色强调 `#8F4E33`；背景 `#FAF6EF`，卡片 `#FFFCF7`。
- 辅助色为沙色 `#F0E2D2`，边框 `#E9DED2`，正文 `#49372E`，次级文字 `#89796E`。
- 卡片圆角 16px，使用轻边框或极弱阴影；字体采用简洁无衬线风格。
- 品牌、界面图标和植物插画统一取自 `public/assets/`；当前导航使用浅陶土底，植物插画仅用于空状态和页脚。
- 笔记列表支持网格和紧凑列表切换；图库支持规则网格和瀑布流，默认规则网格。
- 首页空状态应简洁并提供实际入口，不填充虚假笔记、Demo 或统计数据。

## 构建与测试命令

本机要求 Node.js 18.18+，生产镜像使用 Node.js 22 Alpine。常用命令：

```bash
npm ci                 # 安装锁定依赖
npm run dev            # 本地开发，默认 http://localhost:3000
npm run typecheck      # TypeScript 严格检查
npm run lint           # Next.js ESLint 检查
npm run build          # Next.js standalone 生产构建
docker compose up --build  # 本地 Web + PostgreSQL 容器
```

生产 Compose 文件为 `deploy/docker-compose.prod.yml`，镜像由 `GOTCHANOTES_IMAGE` 指定，数据库凭据由部署 `.env` 注入。应用绑定容器 3000 端口，宿主机仅映射 `127.0.0.1:3001`；`deploy/nginx-gotchanotes.conf` 是合并到现有站点的根路径反代片段。本机使用 Docker buildx 构建并推送明确版本标签，服务器只拉取运行。

当前尚无数据库迁移、管理员认证、自动化测试或端到端测试配置，不应把这些待办视为已实现。后续仍需验证数据库迁移、权限、内容读写、备份恢复和完整端到端流程。Next.js 已启用 standalone 输出；若后续选择 Prisma，构建阶段需要生成客户端，并确认运行镜像包含所需运行依赖。

## 测试策略与验收重点

当前没有测试框架或测试文件。后续测试应围绕 PRD 第 13 节验收标准组织，而不是只验证页面渲染：

- 权限：未登录写 API 返回 401/403；草稿和私有内容不能通过直接 URL 或公开 API 获取。
- 分类：新增分类自动出现在前台，停用分类不造成内容丢失。
- 笔记：新建、保存、编辑、发布、归档和 Markdown 导入正常，slug 保持稳定。
- 编辑器：可视化与源码往返转换不丢失已支持语法，自动保存和冲突保护有效。
- 图片：格式与大小校验生效，多篇笔记可复用同一图片，被引用图片不能被误删。
- 检索：分类、标签、搜索、筛选、排序和分页行为正确。
- Demo：iframe 与外链模式可用，非管理员不能修改地址，嵌入来源和 sandbox 限制有效。
- 安全：构造 Markdown XSS 输入并确认脚本不会执行，验证 CSRF 防护和登录限速。
- 持久化：容器重建及服务重启后，数据库和上传图片仍然存在。
- 恢复：使用数据库备份和同时期的图片备份完整恢复站点。

## 安全要求

- 管理员密码使用 Argon2id 或 bcrypt 哈希；会话 Cookie 设置 `HttpOnly`、`Secure` 和适当的 `SameSite`。
- 所有写操作在服务端鉴权并防 CSRF；隐藏管理按钮不构成权限控制。
- Markdown 和原始 HTML 渲染必须消毒，避免不可信 HTML 和脚本。
- 上传目录不可执行，文件采用白名单、大小限制、签名检查和随机存储名。
- 全站使用 HTTPS；PostgreSQL 不对公网开放，开发数据库端口仅绑定 `127.0.0.1`。
- 密码、`AUTH_SECRET`、数据库连接信息等只能来自部署环境；真实 `.env` 不提交仓库，权限仅允许部署用户读取。
- 不将初始管理员密码写入镜像或仓库，不将开发密码复用于生产。
- 生产环境固定镜像和依赖版本，保留上一版本用于回滚。

## 部署与运维流程

PRD 规划的发布流程：本地完成测试和生产构建，使用 `docker buildx build` 构建带明确版本号的镜像并推送镜像仓库；云服务器更新版本后执行 Compose 拉取和启动，等待健康检查，再验证核心页面。生产环境优先使用明确版本标签，不依赖 `latest`。

本地 Compose 由 `web` 与 `db` 组成；生产 Compose 当前只启动主站 `app`，复用服务器现有 PostgreSQL、共享 Docker 网络和宿主机 Nginx。后续独立部署数据库时的服务器目录基线为：

```text
/srv/gotchanotes/
├── compose.yaml
├── .env
├── data/postgres/
├── uploads/
│   ├── originals/
│   └── thumbnails/
├── backups/
└── logs/
```

2GB 主机的初始内存预算约为 PostgreSQL 300–500MB、Next.js 400–700MB、代理 30–100MB，并给系统和突发负载保留余量。这些是调优起点，不是性能保证。

数据库每日备份，图片定期备份，保留 7–14 天，并将副本保存到服务器之外。数据库与 `uploads` 必须作为同一站点状态一起备份和恢复，定期执行恢复演练。应用更新前确保数据库迁移向前兼容；回滚应用版本时同时检查 schema 兼容性，不能只修改镜像标签。

## 推荐实施顺序

1. 基础骨架：Next.js、顶部导航、视觉规范、数据库、管理员认证。
2. 笔记系统：CRUD、分类标签、Markdown 阅读和搜索。
3. 图片系统：上传、图库、详情、引用关系和删除保护。
4. 编辑器：可视化、源码、预览、自动保存和往返转换测试。
5. 实验室：Demo 列表、详情、iframe 和外链。
6. 上线交付：Docker 镜像、Compose、HTTPS、备份与恢复演练。
