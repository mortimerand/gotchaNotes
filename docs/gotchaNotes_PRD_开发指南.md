# gotchaNotes 产品需求说明书与开发指南

个人知识库 · 技术实验室

PRD / 技术架构 / 数据库建模 / Docker 部署

版本：V1.0 \| 日期：2026-12-23

# 文档说明

本文档用于指导 gotchaNotes
第一版产品的需求确认、技术实现、数据库设计和部署交付。目标读者包括产品设计者、前后端开发人员及
AI 编程代理。

| 项目项     | 约定                                                             |
|------------|------------------------------------------------------------------|
| 产品形态   | 公开访问的个人知识库 + 技术实验室网站                            |
| 核心内容   | Markdown 笔记、图片资源、可运行 Demo                             |
| 主要学科   | 运动康复、植物学、解剖学与生物学、算法与技术；支持后续扩展       |
| 管理权限   | 访客公开浏览；管理员登录后创建、编辑、发布和管理内容             |
| 部署目标   | 本地构建 Docker 镜像并推送镜像仓库，云端 2C2G 服务器拉取镜像部署 |
| 第一版原则 | 模块化单体、低资源占用、数据可迁移、避免过早引入复杂基础设施     |

# 目录

- 1.  产品概述与目标
- 2.  用户角色与使用场景
- 3.  信息架构与导航
- 4.  功能需求与交互逻辑
- 5.  页面与视觉规范
- 6.  技术选型与系统架构
- 7.  数据库建模（PostgreSQL）
- 8.  文件与图片资源设计
- 9.  Demo 接入规范
- 10. 安全、权限与非功能需求
- 11. Docker 与云端部署指南
- 12. 本地开发工作流
- 13. 测试与验收标准
- 14. 迭代计划与风险

# 1. 产品概述与目标

## 1.1 产品定位

gotchaNotes 是一个公开访问的个人知识与实验平台，统一管理可检索的 Markdown
笔记、可复用图片资源，以及可独立运行或嵌入展示的 Demo
子项目。它不是宣传型个人主页，首页不设置口号、欢迎语或大段品牌介绍，优先提供分类入口、搜索和内容入口。

## 1.2 产品目标

- 统一管理多学科内容，不把学科写死在代码中；学科通过分类数据维护。

- 保留 Markdown
  的可移植性，同时提供可视化编辑、源码编辑和预览三种工作模式。

- 图片作为独立资源管理，支持标签、分类、元数据和多篇笔记复用。

- 支持算法、可视化和交互工具等 Demo 的登记、展示、嵌入或独立打开。

- 公开访问与内容管理权限分离，防止匿名用户修改内容。

- 在 2 核 2GB 云服务器上稳定运行，部署流程简单且可回滚。

## 1.3 第一版范围

| 范围 | 纳入 V1                                                 | 暂不纳入 V1                      |
|------|---------------------------------------------------------|----------------------------------|
| 笔记 | 新建、导入 MD、编辑、预览、发布、归档、分类、标签、搜索 | 多人协同编辑、复杂评论系统       |
| 图片 | 上传、图库、详情、标签、引用关系、下载、删除保护        | 在线图像处理流水线、AI 自动识别  |
| Demo | 项目登记、封面、标签、嵌入/外链、可见性、排序           | 云端自动构建任意代码仓库         |
| 用户 | 单管理员登录、公开访客                                  | 多租户、复杂组织权限             |
| 运维 | Docker Compose、PostgreSQL、备份、日志、健康检查        | Kubernetes、微服务、消息队列集群 |

# 2. 用户角色与使用场景

| 角色     | 权限                                                  | 典型任务                                          |
|----------|-------------------------------------------------------|---------------------------------------------------|
| 公开访客 | 浏览已发布笔记、查看图库公开图片、运行公开 Demo、搜索 | 查阅膝关节康复笔记、浏览植物图片、运行算法演示    |
| 管理员   | 登录后台；管理笔记、图片、分类、标签和 Demo           | 上传 MD、插图、编辑内容、发布页面、更新 Demo 地址 |

## 2.1 核心使用流程

1.  访客：进入首页 → 选择分类或搜索 → 打开笔记/图片/Demo → 阅读或交互。

2.  管理员新增笔记：登录 → 新建笔记或导入 Markdown → 可视化编辑/源码编辑
    → 插入图片 → 保存草稿 → 预览 → 发布。

3.  管理员管理图片：图库上传 → 补充标题、替代文本、分类和标签 →
    复制引用或在编辑器中插入 → 查看引用关系。

4.  管理员添加
    Demo：填写项目名称、简介、封面、技术标签、运行地址和展示模式 → 预览
    → 发布。

# 3. 信息架构与导航

采用顶部导航，不采用固定左侧主导航。桌面端顶部栏保持一致；内容页在需要时使用局部侧栏（例如笔记分类、文章目录或图片元数据）。

| 顶部入口 | 页面职责               | 主要子功能                                     |
|----------|------------------------|------------------------------------------------|
| 首页     | 分类入口 + 最近更新    | 学科分类、最近笔记、最近 Demo                  |
| 笔记     | 笔记检索与阅读入口     | 全部笔记、分类、标签、筛选、排序               |
| 实验室   | Demo 项目入口          | 全部项目、算法演示、数据可视化、交互应用、工具 |
| 图库     | 独立图片资源管理与浏览 | 全部图片、分类、标签、图片详情                 |
| 标签     | 跨内容类型的标签检索   | 标签列表、标签详情、关联笔记/图片/Demo         |
| 搜索     | 全站统一搜索           | 笔记标题/正文、图片标题/标签、Demo 名称/描述   |
| 管理     | 管理员入口             | 内容管理、资源管理、分类标签管理、系统设置     |

## 3.1 分类原则

分类采用可维护的数据驱动方式。初始分类建议为：运动康复、植物学、解剖学与生物学、运动训练、算法与技术、其他。管理员可新增、重命名、调整排序或停用分类。不要将上述分类写死为数据库枚举或前端条件分支。

分类用于主要归属；标签用于跨学科主题。例如“叶片形态”属于植物学，同时可以带有“形态学”“显微观察”等标签。笔记、图片和
Demo 均可关联多个标签。

# 4. 功能需求与交互逻辑

## 4.1 首页

- 顶部导航：品牌图标/名称、首页、笔记、实验室、图库、标签、搜索图标、管理入口。

- 分类入口：以 2–6
  列响应式卡片展示启用的一级分类；分类名称、图标、内容数量可选。

- 最近更新：默认展示最近发布或更新的笔记卡片；显示封面（可选）、标题、分类、标签、更新时间。

- 最近实验室项目：展示最近更新或管理员置顶的 Demo 卡片。

- 不显示宣传口号、欢迎语、产品介绍、无实际功能的装饰性统计。

- 首页内容区为空时显示简洁的空状态与对应入口，不展示虚构数据。

## 4.2 笔记列表与阅读

| 功能     | 需求与规则                                                                         |
|----------|------------------------------------------------------------------------------------|
| 列表视图 | 支持网格卡片与紧凑列表切换；记住用户本次会话选择即可。                             |
| 搜索     | 搜索标题、摘要和正文；V1 可先用 PostgreSQL 全文检索。                              |
| 筛选     | 分类、标签、更新时间、发布状态（管理员可见草稿）。                                 |
| 排序     | 最近更新、最近发布、标题；默认最近更新。                                           |
| 笔记卡片 | 标题、摘要、分类、标签、更新时间、封面（可选）、收藏（可选）。                     |
| 阅读页   | Markdown 渲染、标题锚点目录、图片灯箱、代码高亮、数学公式、上一篇/下一篇（可选）。 |
| 公开规则 | 访客只能访问 published 状态且公开的笔记；草稿和归档内容不出现在公开搜索。          |

## 4.3 Markdown 编辑器

编辑器应保留 Markdown
作为笔记的规范存储格式。可视化模式与源码模式共享同一份文档内容，切换时不得丢失未保存更改。

| 能力     | 详细要求                                                                      |
|----------|-------------------------------------------------------------------------------|
| 模式切换 | 可视化编辑 / Markdown 源码 / 预览；切换前同步当前内容。                       |
| 图片插入 | 支持文件选择、拖拽、粘贴；上传成功后插入稳定的资源引用。                      |
| 图片编辑 | 可设置替代文本、说明文字、显示宽度/对齐（以 Markdown 扩展或编辑器节点保存）。 |
| 格式能力 | 标题、粗体、斜体、列表、引用、链接、表格、代码块、分隔线。                    |
| 扩展能力 | 代码高亮、LaTeX 数学公式；复杂交互组件不作为 Markdown 正文的默认能力。        |
| 保存     | 自动保存草稿；明确显示保存中、已保存、保存失败；发布前可预览。                |
| 导入导出 | 导入 .md 文件；图片资源可一并上传/关联；导出 Markdown 与资源清单。            |
| 冲突保护 | 单管理员 V1 仍应使用 updated_at/version 做乐观锁，避免多标签页覆盖。          |

## 4.4 图片图库与图片详情

- 图库支持规则网格与瀑布流切换；默认规则网格，避免大量高分辨率图片导致布局抖动。

- 支持按分类、标签、上传时间筛选，按文件名/标题搜索。

- 图片详情显示预览、原始文件名、标题、尺寸、格式、文件大小、上传时间、分类和标签。

- 显示被哪些笔记引用；支持复制 Markdown 图片引用、复制资源链接和下载。

- 图片独立于笔记存储；删除图片前检查引用关系。存在引用时默认禁止硬删除，先要求替换引用或解除关联。

- 上传时校验文件大小、扩展名和 MIME；生成缩略图可作为后续优化，V1
  可优先保留原图并使用浏览器尺寸约束。

## 4.5 Demo 实验室

| 字段/功能  | 说明                                      |
|------------|-------------------------------------------|
| 名称与摘要 | 项目名称、简短说明、详细介绍（可选）      |
| 封面       | 引用图库中的图片资源                      |
| 技术标签   | 例如 Python、JavaScript、算法、可视化     |
| 运行方式   | iframe 嵌入 / 新窗口独立打开 / 仅外部链接 |
| 运行地址   | 允许的 HTTPS URL；管理员录入并验证格式    |
| 项目状态   | 草稿、已发布、已停用                      |
| 展示设置   | 卡片排序、是否置顶、iframe 高度、全屏入口 |

iframe 安全：只允许管理员配置的来源域名；设置 sandbox 属性并按需开放
allow-scripts、allow-same-origin、allow-forms
等能力。避免默认授予全部权限。被嵌入站点还需允许本域名通过 CSP
frame-ancestors 加载。

## 4.6 管理后台

- 管理入口要求管理员登录；公开访客不可见编辑、删除、上传和发布操作。

- 笔记管理：草稿/已发布/已归档筛选，批量归档可后续实现。

- 图片管理：上传、编辑元数据、标签、引用检查、删除保护。

- Demo 管理：创建、编辑、预览、发布、停用。

- 分类与标签：增删改查、排序、停用；分类停用前检查内容归属。

- 系统设置：站点名称、默认首页模块、上传限制、允许的 Demo 域名。

# 5. 页面与视觉规范

| 设计项   | 规范                                                   |
|----------|--------------------------------------------------------|
| 整体布局 | 顶部导航 + 页面内容区；内容最大宽度为 1280px。         |
| 主色     | 暖陶土 \#A65F3F；悬停与深色强调 \#8F4E33。             |
| 背景     | 暖米白 \#FAF6EF；纸白卡片 \#FFFCF7。                   |
| 辅助色   | 沙色 \#F0E2D2；边框 \#E9DED2；正文 \#49372E。         |
| 文字     | 次级文字 \#89796E；简洁无衬线字体，标题层级明确。     |
| 卡片     | 圆角 16px，轻边框或极弱阴影；避免过多装饰。            |
| 图像     | 品牌、界面图标和植物插画统一位于 `public/assets/`。   |
| 图片     | 笔记封面可统一裁切比例；图库必须保留原图比例。         |
| 响应式   | 桌面优先；平板缩减列数；手机顶部导航折叠为菜单。       |

设计约束：页面不出现“把知识整理成体系”等宣传文案。所有首页模块标题应为“分类”“最近更新”“实验室项目”等功能性名称。

# 6. 技术选型与系统架构

## 6.1 推荐技术栈

| 层级          | 推荐                                             | 选择理由/注意事项                                                    |
|---------------|--------------------------------------------------|----------------------------------------------------------------------|
| 前端框架      | Next.js（React + TypeScript）                    | 适合公开内容站点、SEO、服务端渲染；统一前后端入口，减少服务数量。    |
| UI            | Tailwind CSS + shadcn/ui                         | 快速实现一致的组件体系；控制样式体积。                               |
| 编辑器        | Tiptap（ProseMirror）+ Markdown 转换             | 可视化编辑体验成熟；需验证 Markdown round-trip，避免不支持语法丢失。 |
| Markdown 渲染 | remark / rehype                                  | 统一渲染链；启用原始 HTML 时必须严格消毒，默认不允许不可信 HTML。    |
| 数据库        | PostgreSQL 16/17                                 | 关系数据、全文检索、JSONB 元数据均可在一个数据库内完成。             |
| ORM           | Prisma 或 Drizzle（二选一）                      | 建议团队熟悉哪一个就固定使用哪一个；迁移必须纳入版本控制。           |
| 文件存储      | V1：服务器持久化目录；后续可迁移 S3 兼容对象存储 | 图片文件不直接存数据库；数据库保存元数据和存储 key。                 |
| 反向代理      | Caddy 或 Nginx（二选一）                         | HTTPS、压缩、静态资源缓存；2C2G 不同时运行多个代理。                 |
| 容器编排      | Docker Compose                                   | 单机多容器部署足够；不引入 Kubernetes。                              |
| 监控          | Docker healthcheck + 日志轮转 + 外部可用性探测   | V1 不部署重量级监控栈。                                              |

## 6.2 架构原则

- 采用模块化单体：一个 Web 应用负责公开页面、管理页面和 API；PostgreSQL
  独立容器；反向代理独立容器。

- 不部署 Redis、独立搜索引擎、消息队列或
  Kubernetes，除非后续出现明确性能需求。

- 图片文件放在 Docker volume
  绑定的宿主持久化目录；数据库只存元数据和相对存储路径。

- Demo 优先作为外部静态站点或独立容器部署；主站只登记 URL
  和展示配置，避免在 2C2G 主机内运行不受控的用户代码。

- 本地构建不可依赖云服务器构建；云端只负责拉取已构建镜像、启动服务和持久化数据。

## 6.3 逻辑架构

``` text
访客 / 管理员浏览器
        |
      HTTPS
        |
  Caddy / Nginx
        |
  Next.js Web 应用
  |       |        |
页面/API  Markdown  Demo 元数据
        |
    PostgreSQL
        |
  数据卷 / 图片目录

图片文件：宿主机持久化目录（不放容器临时层）
Demo：外部 HTTPS 地址或独立部署的静态站点
```

# 7. 数据库建模（PostgreSQL）

## 7.1 建模原则

- 分类、标签均为数据表，不使用固定枚举，以支持未来学科扩展。

- 笔记正文以 Markdown TEXT 保存；不要把编辑器内部 JSON
  作为唯一正文格式。

- 图片资源独立建模；笔记与图片通过关联表建立多对多关系。

- Demo 独立建模；封面图引用 assets，不重复存储图片。

- 所有公开内容通过 status + published_at + is_public
  控制发布，不依赖前端隐藏。

- 时间统一存储为 timestamptz；应用层统一使用 UTC 存储、按用户时区展示。

## 7.2 实体关系概览

``` text
users 1---N notes
categories 1---N notes
notes N---M tags          (note_tags)
notes N---M assets        (note_assets)
categories 1---N assets   (assets.category_id，可为空)
assets N---M tags         (asset_tags)
demos N---M tags          (demo_tags)
assets 1---N demos        (demos.cover_asset_id，可为空)
notes 1---N note_revisions（可选，建议预留）
```

## 7.3 核心数据表

| 表名           | 用途             | 关键字段                                                                                                                                |
|----------------|------------------|-----------------------------------------------------------------------------------------------------------------------------------------|
| users          | 管理员账户       | id, email, password_hash, role, is_active, created_at                                                                                   |
| categories     | 多级分类         | id, parent_id, name, slug, description, icon, sort_order, is_active                                                                     |
| notes          | Markdown 笔记    | id, category_id, author_id, title, slug, excerpt, content_md, cover_asset_id, status, is_public, published_at, created_at, updated_at   |
| tags           | 统一标签         | id, name, slug, created_at                                                                                                              |
| note_tags      | 笔记标签关系     | note_id, tag_id                                                                                                                         |
| assets         | 图片/附件元数据  | id, uploader_id, category_id, original_name, storage_key, mime_type, size_bytes, width, height, alt_text, caption, checksum, created_at |
| note_assets    | 笔记引用图片     | note_id, asset_id, reference_key, sort_order                                                                                            |
| asset_tags     | 图片标签关系     | asset_id, tag_id                                                                                                                        |
| demos          | Demo 项目        | id, title, slug, summary, description, cover_asset_id, launch_mode, launch_url, embed_url, status, is_public, sort_order                |
| demo_tags      | Demo 标签关系    | demo_id, tag_id                                                                                                                         |
| note_revisions | 笔记版本（建议） | id, note_id, content_md, revision_no, created_by, created_at                                                                            |

## 7.4 PostgreSQL DDL 参考

``` sql
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'admin',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID REFERENCES categories(id) ON DELETE RESTRICT,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  description TEXT,
  icon VARCHAR(80),
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  uploader_id UUID REFERENCES users(id) ON DELETE SET NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  original_name TEXT NOT NULL,
  storage_key TEXT NOT NULL UNIQUE,
  mime_type VARCHAR(120) NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
  width INT,
  height INT,
  alt_text TEXT,
  caption TEXT,
  checksum CHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES users(id) ON DELETE SET NULL,
  cover_asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
  title VARCHAR(240) NOT NULL,
  slug VARCHAR(260) NOT NULL UNIQUE,
  excerpt TEXT,
  content_md TEXT NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','published','archived')),
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE note_tags (
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (note_id, tag_id)
);

CREATE TABLE note_assets (
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE RESTRICT,
  reference_key VARCHAR(500),
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (note_id, asset_id, sort_order)
);

CREATE TABLE asset_tags (
  asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (asset_id, tag_id)
);

CREATE TABLE demos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cover_asset_id UUID REFERENCES assets(id) ON DELETE SET NULL,
  title VARCHAR(240) NOT NULL,
  slug VARCHAR(260) NOT NULL UNIQUE,
  summary TEXT,
  description TEXT,
  launch_mode VARCHAR(20) NOT NULL DEFAULT 'external'
    CHECK (launch_mode IN ('embed','external','link')),
  launch_url TEXT,
  embed_url TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','published','archived')),
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE demo_tags (
  demo_id UUID NOT NULL REFERENCES demos(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (demo_id, tag_id)
);

CREATE INDEX idx_notes_public_updated
  ON notes (updated_at DESC)
  WHERE status = 'published' AND is_public = TRUE;
CREATE INDEX idx_notes_category_updated
  ON notes (category_id, updated_at DESC);
CREATE INDEX idx_assets_category_created
  ON assets (category_id, created_at DESC);
CREATE INDEX idx_demos_public_sort
  ON demos (sort_order, updated_at DESC)
  WHERE status = 'published' AND is_public = TRUE;
CREATE INDEX idx_notes_title_trgm ON notes USING GIN (title gin_trgm_ops);
CREATE INDEX idx_notes_content_fts ON notes
  USING GIN (to_tsvector('simple', coalesce(title,'') || ' ' ||
                              coalesce(excerpt,'') || ' ' ||
                              coalesce(content_md,'')));
```

说明：上述 DDL 是 V1 逻辑基线。gen_random_uuid() 在现代 PostgreSQL
版本中可用；如果选定版本不支持，应启用 pgcrypto 或由应用层生成
UUID。全文检索的 simple 配置适合初步实现，但中文分词效果有限；V1
可先结合标题/标签检索与 pg_trgm 模糊匹配，后续再评估中文分词扩展。

## 7.5 关键约束与后续扩展

- slug 应在应用层生成并保证唯一；修改标题时默认不自动改变已发布
  slug，避免外链失效。

- 删除分类前要求迁移或解除其下内容；数据库使用 RESTRICT 防止误删。

- 图片删除采用软删除或引用检查；不能因一篇笔记删除图片而影响其他笔记。

- note_assets 的 reference_key 用于记录 Markdown
  中资源引用标识；若同一图片在一篇笔记中多次出现，应允许多条引用记录，可将主键调整为独立
  id。

- 建议为 notes 增加 version INT 字段实现乐观锁；更新时以 id + version
  为条件，成功后 version + 1。

- 若未来需要多作者，可增加 user_roles/permissions；V1 单管理员无需复杂
  RBAC。

# 8. 文件与图片资源设计

## 8.1 存储策略

V1 推荐将图片存储在云服务器宿主机的持久化目录，并通过 Docker bind mount
映射到 Web 容器。PostgreSQL 仅保存
storage_key、文件类型、尺寸、校验和等元数据。容器重建不应影响图片文件。

``` text
/srv/gotchanotes/
  ├── compose.yaml
  ├── .env
  ├── data/
  │   └── postgres/
  ├── uploads/
  │   ├── originals/
  │   └── thumbnails/
  ├── backups/
  └── logs/
```

## 8.2 上传规则

- 限制允许类型：JPEG、PNG、WebP、GIF；SVG
  默认禁用或经过严格清洗后才允许。

- 建议 V1 单文件上限
  10MB，可在配置中调整；限制单次上传数量和总请求体大小。

- 文件名不直接作为磁盘路径；使用 UUID 或随机
  storage_key，防止路径穿越和重名覆盖。

- 检查扩展名、MIME 与文件签名；不要仅信任浏览器传入的 Content-Type。

- 保存 SHA-256 校验和，用于去重检测或备份校验；V1 不强制自动去重。

- 图片 URL 使用稳定的资源路由或静态文件路径；Markdown
  导出时将引用替换为相对路径并打包资源。

# 9. Demo 接入规范

| 场景                | 推荐方式              | 要求                                           |
|---------------------|-----------------------|------------------------------------------------|
| 纯前端小 Demo       | 独立静态站点 + iframe | 单独域名/路径，配置 CSP frame-ancestors。      |
| 复杂交互应用        | 新窗口独立打开        | 主站保存 launch_url；提供返回主站入口。        |
| 外部第三方工具      | 外链                  | 显示外部跳转提示；仅允许 HTTPS。               |
| 需要后端计算的 Demo | 独立服务部署          | 不要与主站共享权限；限制资源、网络和访问范围。 |

V1 不建议在主站后台直接上传并执行任意代码，也不建议让用户提交 Git
仓库后由主站自动构建。这样会显著增加安全风险和 2C2G 服务器负载。

# 10. 安全、权限与非功能需求

| 领域     | 最低要求                                                                                    |
|----------|---------------------------------------------------------------------------------------------|
| 认证     | 管理员密码使用 Argon2id 或 bcrypt 哈希；启用安全会话 Cookie（HttpOnly、Secure、SameSite）。 |
| 权限     | 所有写 API 服务端鉴权；前端隐藏按钮不构成权限控制。                                         |
| 公开内容 | 仅返回 status=published 且 is_public=true 的内容。                                          |
| CSRF/XSS | 写操作防 CSRF；Markdown 渲染消毒；避免不可信 HTML/脚本。                                    |
| 上传安全 | 文件类型白名单、大小限制、随机文件名、非执行目录存储。                                      |
| 网络     | HTTPS；数据库不向公网暴露；SSH 使用密钥并限制来源。                                         |
| 备份     | 数据库每日备份；图片目录定期备份；至少保留 7–14 天备份。                                    |
| 性能     | 首页、笔记列表分页；图片缩略图/懒加载；避免一次加载完整图库。                               |
| 可用性   | 容器健康检查、自动重启、日志轮转、备份恢复演练。                                            |

## 10.1 2 核 2GB 资源预算

| 组件          | 内存预算建议 | 备注                                                       |
|---------------|--------------|------------------------------------------------------------|
| PostgreSQL    | 约 300–500MB | 小连接池；shared_buffers 初期 128MB 左右，按实际负载调优。 |
| Next.js 应用  | 约 400–700MB | 生产模式运行；限制 Node heap，避免开发模式上云。           |
| Caddy/Nginx   | 约 30–100MB  | 只运行一个反向代理。                                       |
| 系统与 Docker | 约 300–500MB | 保留系统缓存和突发空间。                                   |
| 余量          | 约 300–500MB | 避免内存耗尽；swap 只能作为缓冲，不替代内存。              |

资源预算是起始估算，不是性能保证。实际占用取决于 Node
版本、依赖、并发、图片处理方式和 PostgreSQL 查询。2GB
主机上不建议在生产容器内进行图片批量转换、编译构建或运行多个 Demo。

# 11. Docker 与云端部署指南

## 11.1 推荐部署拓扑

``` text
本地开发机
  ├─ 编写代码 / 运行测试
  ├─ docker buildx build
  └─ push 到镜像仓库（GHCR / Docker Hub / 私有 Registry）
                         |
                         v
云服务器（2C2G）
  ├─ Docker Engine + Compose
  ├─ Caddy（80/443）
  ├─ gotchaNotes Web（应用镜像）
  └─ PostgreSQL（官方镜像 + 持久化卷）
       ├─ /srv/gotchanotes/data/postgres
       └─ /srv/gotchanotes/uploads
```

## 11.2 镜像发布流程

1.  本地完成代码、测试和生产构建。

2.  为镜像打版本标签，例如 v1.0.0，同时可额外标记 latest。

3.  推送到镜像仓库；生产环境优先使用明确版本标签，不依赖 latest。

4.  云服务器登录镜像仓库并 docker compose pull。

5.  执行 docker compose up -d，等待健康检查通过。

6.  验证首页、登录、笔记读取、图片读取和 Demo 页面。

7.  保留上一版本镜像标签，出现问题时回滚。

## 11.3 Dockerfile 示例（Next.js standalone）

``` dockerfile
# syntax=docker/dockerfile:1
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder /app/public ./public
COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static
USER app
EXPOSE 3000
CMD ["node", "server.js"]
```

Next.js 需在 next.config 中启用 output: 'standalone'。如果项目使用
Prisma，需在构建阶段正确生成客户端，并确认运行镜像包含所需的 query
engine/运行依赖。

## 11.4 Docker Compose 示例

``` yaml
services:
  web:
    image: ghcr.io/你的账号/gotchanotes:${APP_VERSION}
    restart: unless-stopped
    env_file: .env
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
      UPLOAD_DIR: /app/uploads
    volumes:
      - ./uploads:/app/uploads
    depends_on:
      db:
        condition: service_healthy
    expose:
      - "3000"
    mem_limit: 700m
    cpus: 1.0

  db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - ./data/postgres:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER} -d ${POSTGRES_DB}"]
      interval: 10s
      timeout: 5s
      retries: 5
    mem_limit: 500m
    cpus: 0.7

  proxy:
    image: caddy:2-alpine
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config
    depends_on:
      - web
    mem_limit: 100m

volumes:
  caddy_data:
  caddy_config:
```

说明：Compose 的 mem_limit/cpus 是资源约束示例，应在目标 Docker Compose
版本上验证。web
容器需要确保上传目录权限正确。生产环境应固定镜像版本，不要把密码写入代码仓库。

## 11.5 环境变量示例

``` dotenv
APP_VERSION=v1.0.0
POSTGRES_DB=gotchanotes
POSTGRES_USER=gotchanotes
POSTGRES_PASSWORD=替换为高强度随机密码
DATABASE_URL=postgresql://gotchanotes:密码@db:5432/gotchanotes
AUTH_SECRET=替换为至少32字节随机密钥
SITE_URL=https://你的域名
UPLOAD_DIR=/app/uploads
MAX_UPLOAD_MB=10
```

真实部署时 DATABASE_URL 中的密码需进行 URL
编码；更推荐由应用从独立变量组装连接串，避免特殊字符导致解析错误。 .env
文件权限设置为仅部署用户可读（例如 chmod 600），并加入 .gitignore。

## 11.6 Caddyfile 示例

``` caddy
example.com {
  encode zstd gzip
  reverse_proxy web:3000
  header {
    X-Content-Type-Options nosniff
    Referrer-Policy strict-origin-when-cross-origin
    X-Frame-Options SAMEORIGIN
  }
}
```

将 example.com 替换为真实域名，并提前将 DNS A/AAAA
记录指向云服务器。Caddy 可自动申请和续期 HTTPS 证书。若允许某些 Demo
页面被外部 iframe 嵌入，需要按实际策略调整 frame
相关响应头；不要盲目设置全站允许任意来源嵌入。

## 11.7 云服务器初始化

1.  选择 Ubuntu 22.04/24.04 LTS 等受支持系统，更新系统补丁。

2.  创建非 root 部署用户，使用 SSH 密钥登录；关闭密码 SSH
    登录（确认密钥可用后再操作）。

3.  配置防火墙：开放 22（最好限制来源）、80、443；不要开放 PostgreSQL
    5432。

4.  安装 Docker Engine 与 Docker Compose
    Plugin，使用官方安装文档中的当前步骤。

5.  创建 /srv/gotchanotes 目录结构，设置 uploads、data、backups 的权限。

6.  配置 DNS，创建 .env，上传 compose.yaml 与 Caddyfile。

7.  docker login 镜像仓库；docker compose pull；docker compose up -d。

8.  运行数据库迁移和初始化管理员命令；检查 docker compose
    ps、日志和健康状态。

## 11.8 本地构建并推送镜像示例

``` bash
# 登录镜像仓库
docker login ghcr.io

# 构建并推送（在项目根目录执行）
docker buildx build --platform linux/amd64 \
  -t ghcr.io/你的账号/gotchanotes:v1.0.0 \
  --push .

# 云服务器拉取并启动
cd /srv/gotchanotes
docker compose pull
docker compose up -d

# 查看状态和日志
docker compose ps
docker compose logs -f --tail=100 web
```

若云服务器为 ARM 架构，应将 buildx 的 platform 改为
linux/arm64，或构建多架构镜像。先确认云服务器 CPU 架构（uname -m）。

## 11.9 数据库迁移与备份

``` bash
# 备份数据库（在服务器执行）
docker compose exec -T db pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" \
  > ./backups/db_$(date +%F_%H%M).sql

# 恢复前先确认目标库与备份文件
cat ./backups/备份文件.sql | \
  docker compose exec -T db psql -U "$POSTGRES_USER" "$POSTGRES_DB"
```

正式脚本应从 .env
安全读取变量；上面的命令用于说明流程。备份应复制到云服务器之外的第二位置（对象存储或本地
NAS）。数据库备份与 uploads
图片目录必须一起备份，才能完整恢复。建议每晚数据库备份、每日或每周图片增量/全量备份，并定期进行恢复演练。

## 11.10 更新与回滚

- 发布新版本：本地测试 → 构建带版本号镜像 → 推送 → 云端更新 APP_VERSION
  → pull → up -d。

- 数据库迁移必须向前兼容：先部署兼容新旧结构的代码，再执行破坏性字段删除。

- 回滚应用：将 APP_VERSION 改回上一版本并重新 up -d。

- 数据库结构已迁移时，不能只回滚应用而忽略 schema
  兼容性；必要时从备份恢复。

- 部署前检查剩余磁盘空间，尤其是 PostgreSQL 数据、上传图片和旧镜像。

# 12. 本地开发工作流

## 12.1 推荐项目目录

``` text
gotchanotes/
  ├── app/                  # Next.js 页面与路由
  │   ├── (public)/         # 首页、笔记、图库、实验室
  │   ├── admin/            # 管理后台
  │   └── api/              # API 路由
  ├── components/           # UI 组件
  ├── features/
  │   ├── notes/
  │   ├── assets/
  │   ├── demos/
  │   ├── taxonomy/
  │   └── auth/
  ├── lib/                  # DB、认证、存储、校验
  ├── prisma/               # schema 与 migrations（若选 Prisma）
  ├── public/
  ├── scripts/              # seed、备份辅助脚本
  ├── uploads/              # 本地开发上传目录（gitignore）
  ├── Dockerfile
  ├── compose.yaml
  └── .env.example
```

## 12.2 开发步骤

1.  创建 Next.js + TypeScript 项目，配置 Tailwind 与组件库。

2.  启动本地 PostgreSQL（可通过 Docker Compose），配置 schema 与迁移。

3.  先完成分类、标签、笔记、图片、Demo 的数据模型和 seed 数据。

4.  完成公开页面：首页、笔记列表、笔记阅读、图库、实验室。

5.  实现管理员认证和管理 API，再开发编辑器和上传流程。

6.  实现 Markdown 可视化/源码/预览切换与图片引用。

7.  增加搜索、分页、过滤、空状态和错误状态。

8.  编写 Dockerfile，进行生产构建和容器内验证。

9.  本地构建镜像并推送到镜像仓库，云端拉取部署。

## 12.3 开发环境 Compose（数据库）

``` yaml
services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: gotchanotes
      POSTGRES_USER: gotchanotes
      POSTGRES_PASSWORD: local_dev_password
    ports:
      - "127.0.0.1:5432:5432"
    volumes:
      - pg_dev_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U gotchanotes -d gotchanotes"]
      interval: 5s
      timeout: 5s
      retries: 10
volumes:
  pg_dev_data:
```

本地开发数据库密码仅用于开发，不能复用到生产环境。数据库端口绑定
127.0.0.1，避免暴露到局域网。

# 13. 测试与验收标准

| 模块     | 验收标准                                                                   |
|----------|----------------------------------------------------------------------------|
| 公开访问 | 未登录可访问首页、已发布笔记、公开图库与 Demo；草稿不可通过 URL/API 读取。 |
| 分类     | 管理员新增分类后前台自动出现；停用分类不会造成内容丢失。                   |
| 笔记     | 新建、保存、编辑、发布、归档、导入 MD 正常；slug 稳定。                    |
| 编辑器   | 可视化与源码切换后内容无明显丢失；图片、表格、代码块等往返转换通过测试。   |
| 图片     | 上传后可预览；多篇笔记可引用同一图片；被引用图片不能被误删。               |
| 图库     | 分类、标签、搜索和分页正常；原图下载可用。                                 |
| Demo     | iframe 和外链模式均可用；不允许非管理员修改 Demo 地址。                    |
| 安全     | 管理 API 未登录返回 401/403；Markdown XSS 测试不执行脚本；上传校验生效。   |
| 部署     | 服务器重启后服务自动恢复；容器重建后数据库和上传图片仍存在。               |
| 备份     | 能够从数据库备份和图片备份恢复完整站点内容。                               |

# 14. 迭代计划与风险

## 14.1 建议迭代顺序

| 阶段             | 交付内容                                           | 完成标志                       |
|------------------|----------------------------------------------------|--------------------------------|
| 阶段 1：基础骨架 | 项目脚手架、顶部导航、视觉规范、数据库、管理员认证 | 能登录管理，公开页面路由可访问 |
| 阶段 2：笔记系统 | 笔记 CRUD、分类标签、Markdown 阅读、搜索           | 可导入、编辑并发布 MD          |
| 阶段 3：图片系统 | 上传、图库、详情、引用关系                         | 图片可复用且删除有保护         |
| 阶段 4：编辑器   | 可视化/源码/预览、自动保存                         | 双模式切换和图片插入稳定       |
| 阶段 5：实验室   | Demo 列表、详情、iframe/外链                       | 至少支持两种运行方式           |
| 阶段 6：上线交付 | Docker 镜像、云端 Compose、HTTPS、备份             | 2C2G 服务器部署并完成恢复演练  |

## 14.2 主要风险与处理

| 风险                             | 影响                 | 建议措施                                                |
|----------------------------------|----------------------|---------------------------------------------------------|
| 可视化编辑器 Markdown 往返不完全 | 源码切换时格式丢失   | 明确支持语法子集；保存 Markdown；建立 round-trip 测试。 |
| 图片路径与 Markdown 导出耦合     | 迁移或导出后图片失效 | 使用独立 storage_key 和导出重写机制。                   |
| 2GB 内存不足                     | OOM、服务重启        | 单体应用、限制容器资源、禁用云端构建、避免图像批处理。  |
| Demo iframe 安全                 | 第三方脚本或来源风险 | 管理员白名单、sandbox、CSP、独立域名。                  |
| 数据库与图片备份不一致           | 恢复后出现缺图       | 统一备份时间窗口并定期恢复演练。                        |
| 公开站点管理接口暴露             | 内容被篡改           | 服务端鉴权、CSRF 防护、登录限速、强密码。               |

# 附录 A：关键产品决策

- 首页只保留分类入口、最近更新和最近实验室项目，不放介绍性文案。

- 顶部导航为主导航；内容页按需使用局部侧栏。

- 学科分类为动态数据，未来可增加植物学或其他主题。

- 笔记正文以 Markdown
  为核心存储格式；编辑器可视化状态不能成为唯一数据源。

- 图片独立存储、独立入库、支持多对多引用。

- 图库支持网格/瀑布流切换；笔记列表支持网格/列表切换。

- Demo 支持 iframe、独立打开和外链三种接入方式。

- 公开访客只读；管理员登录后管理内容。

- 部署采用 Docker Compose；本地构建镜像并推送，云端只拉取运行。

- V1 以单机模块化单体为主，不引入 Kubernetes、Redis、独立搜索集群。

# 附录 B：实施前需要最终确认的参数

| 参数            | 建议默认值         | 备注                         |
|-----------------|--------------------|------------------------------|
| 域名            | 待配置             | 用于 DNS、HTTPS 和站点 URL   |
| 镜像仓库        | GHCR 或 Docker Hub | 选择一个并固定镜像命名规则   |
| 服务器系统      | Ubuntu LTS         | 部署前确认 CPU 架构          |
| PostgreSQL      | 16 Alpine          | 固定主版本，定期小版本更新   |
| 最大图片大小    | 10MB               | 可按实际图片使用场景调整     |
| 管理员账户      | 部署后初始化       | 不要将初始密码写入镜像或仓库 |
| 备份保留        | 7–14 天            | 备份副本存放在服务器之外     |
| Demo 域名白名单 | 按需配置           | iframe 模式必须配置来源策略  |

------------------------------------------------------------------------

**—— 文档结束 ——**
