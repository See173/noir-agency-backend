# NOIR Agency 数字创意工作室网站

NOIR 数字创意工作室网站，融合前卫设计与现代技术的完整解决方案。

---

## ✨ 功能特性

### 前端页面
- 🎬 **沉浸式启动页** - 精美的加载动画与火箭发射进入按钮
- 🏠 **首页** - Hero区域、精选作品集、工作室理念展示
- 🏢 **工作室页面** - 团队成员展示、工作流程介绍
- 📰 **新闻页面** - 最新动态与资讯发布
- 📁 **档案页面** - 项目作品集展示
- 👁️ **关于页面** - 品牌理念与文化介绍
- 🛍️ **商店页面** - 商品列表与详情展示
- 🔐 **管理后台** - 完整的内容管理系统

### 后端功能
- 🛍️ **商品管理** - 添加、编辑、删除商品
- 📰 **新闻管理** - 发布最新动态和新闻
- 🎉 **活动管理** - 管理线上线下活动
- 📁 **作品集管理** - 项目档案管理
- 👥 **团队管理** - 团队成员信息管理
- 🔄 **工作流程管理** - 工作流程展示
- 🔐 **管理员认证** - 安全的后台登录

### 数据库支持
- 📦 **JSON文件存储** - 零配置，快速部署
- 🗄️ **MySQL数据库** - 企业级数据持久化

---

## 🚀 快速开始

### 1. 安装依赖

```bash
cd d:\Ahtml\noir-agency-backend
npm install
```

### 2. 配置环境变量

复制示例文件并配置：

```bash
# Windows
copy .env.example .env

# 或手动复制 .env.example 为 .env
```

编辑 `.env` 文件配置：

```env
# 服务器端口
PORT=3000

# MySQL数据库配置（可选，不配置则使用JSON存储）
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=noir_agency

# 管理员账号
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

### 3. 初始化MySQL数据库（可选）

如果你想使用MySQL数据库：

1. 确保MySQL服务已启动
2. 执行 `database/init.sql` 脚本初始化数据库和表结构
3. 配置 `.env` 文件中的数据库连接信息

### 4. 启动服务器

Windows用户可以直接双击 `启动.bat` 文件，或使用命令：

```bash
# 生产模式
npm start

# 开发模式（需要安装nodemon）
npm run dev
```

### 5. 访问系统

启动成功后，访问以下地址：

- 🌐 网站首页：http://localhost:3000
- 🏢 工作室页面：http://localhost:3000/工作室.html
- 📰 新闻页面：http://localhost:3000/新闻.html
- 📁 档案页面：http://localhost:3000/档案.html
- 👁️ 关于页面：http://localhost:3000/关于.html
- 🛍️ 商店页面：http://localhost:3000/shop.html
- 🔐 管理后台：http://localhost:3000/admin.html

### 6. 登录管理后台

- **用户名**: admin
- **密码**: admin123

---

## 📁 项目结构

```
noir-agency-backend/
├── public/                      # 前端页面
│   ├── index.html              # 首页（带启动动画）
│   ├── 工作室.html             # 工作室页面
│   ├── 新闻.html               # 新闻页面
│   ├── 档案.html               # 档案页面
│   ├── 关于.html               # 关于页面
│   ├── shop.html               # 商品展示页
│   ├── product.html            # 商品详情页
│   └── admin.html              # 管理后台
├── routes/                      # API 路由
│   ├── products.js             # 商品接口
│   ├── news.js                 # 新闻接口
│   ├── events.js               # 活动接口
│   ├── portfolio.js            # 作品集接口
│   ├── team.js                 # 团队接口
│   ├── process.js              # 工作流程接口
│   ├── settings.js             # 设置接口
│   └── contact.js              # 联系表单接口
├── data/                        # 数据存储（JSON模式）
│   ├── store.js                # JSON数据操作类
│   ├── db_store.js             # MySQL数据操作类
│   ├── products.json           # 商品数据
│   ├── news.json               # 新闻数据
│   ├── events.json             # 活动数据
│   ├── portfolio.json          # 作品集数据
│   ├── team.json               # 团队数据
│   ├── process.json            # 工作流程数据
│   └── admin.json              # 管理员账号
├── database/                    # 数据库相关
│   ├── config.js               # 数据库连接配置
│   └── init.sql                # 数据库初始化脚本
├── server.js                    # 服务器主文件
├── .env                         # 环境变量配置
├── .env.example                 # 环境变量示例
├── package.json
├── 启动.bat                     # Windows快速启动脚本
├── nginx.conf.example           # Nginx配置示例
└── render.yaml                  # Render部署配置
```

---

## 📡 API 接口文档

### 商品 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/products` | 获取所有商品 |
| GET | `/api/products/:id` | 获取单个商品 |
| POST | `/api/products` | 添加商品 |
| PUT | `/api/products/:id` | 更新商品 |
| DELETE | `/api/products/:id` | 删除商品 |

### 新闻 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/news` | 获取所有新闻 |
| GET | `/api/news/:id` | 获取单条新闻 |
| POST | `/api/news` | 添加新闻 |
| PUT | `/api/news/:id` | 更新新闻 |
| DELETE | `/api/news/:id` | 删除新闻 |

### 活动 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/events` | 获取所有活动 |
| GET | `/api/events/:id` | 获取单个活动 |
| POST | `/api/events` | 添加活动 |
| PUT | `/api/events/:id` | 更新活动 |
| DELETE | `/api/events/:id` | 删除活动 |

### 作品集 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/portfolio` | 获取所有作品 |
| GET | `/api/portfolio/:id` | 获取单个作品 |
| POST | `/api/portfolio` | 添加作品 |
| PUT | `/api/portfolio/:id` | 更新作品 |
| DELETE | `/api/portfolio/:id` | 删除作品 |

### 团队 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/team` | 获取所有团队成员 |
| GET | `/api/team/:id` | 获取单个成员 |
| POST | `/api/team` | 添加成员 |
| PUT | `/api/team/:id` | 更新成员 |
| DELETE | `/api/team/:id` | 删除成员 |

### 工作流程 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/process` | 获取所有流程 |
| GET | `/api/process/:id` | 获取单个流程 |
| POST | `/api/process` | 添加流程 |
| PUT | `/api/process/:id` | 更新流程 |
| DELETE | `/api/process/:id` | 删除流程 |

---

## 💾 数据管理

### 两种存储模式

#### 1. JSON文件存储（默认，零配置）
- 数据存储在 `data/` 目录下的 JSON 文件中
- 无需安装数据库，开箱即用
- 适合小型项目和快速原型

#### 2. MySQL数据库（推荐生产环境）
- 企业级数据持久化
- 支持事务和复杂查询
- 更好的性能和可靠性

### 切换存储模式

**使用JSON存储：**
- 不配置 `.env` 文件中的数据库连接信息，或留空
- 系统自动使用JSON文件存储

**使用MySQL存储：**
- 配置 `.env` 文件中的数据库连接信息
- 确保MySQL服务已启动并执行了初始化脚本
- 系统自动检测并切换到MySQL存储

### 数据库初始化

执行 `database/init.sql` 脚本：

```bash
# 使用MySQL命令行
mysql -u root -p < database/init.sql

# 或使用MySQL Workbench等工具执行SQL文件
```

初始化脚本会：
- 创建 `noir_agency` 数据库
- 创建所有必要的数据表
- 插入示例数据

---

## 🎨 页面功能详解

### 首页 (index.html)
- 沉浸式启动动画
- Hero区域：2026年度合作开放标识
- 精选作品集展示
- 工作室理念介绍
- 响应式设计，适配各种设备

### 工作室页面 (工作室.html)
- 团队成员网格展示
- 工作流程动态渲染
- 统一的视觉风格

### 新闻页面 (新闻.html)
- 最新动态列表
- 卷数标识：2026
- 动态加载API数据

### 档案页面 (档案.html)
- 项目作品集网格
- 年份筛选：2026、2025、2024
- 动态数据管理

### 管理后台 (admin.html)
- 多标签页管理界面
- 商品、新闻、活动、作品集、团队、流程管理
- 图片占位处理（无图片时显示"无图片"）
- 实时数据更新

---

## 🖥️ 部署指南

### 方案 1：使用 Render（推荐）

1. 将项目推送到 GitHub
2. 在 [Render](https://render.com) 创建新的 Web Service
3. 连接 GitHub 仓库
4. 配置环境变量（数据库连接等）
5. 设置启动命令：`npm start`
6. 部署完成！

### 方案 2：使用 Railway

1. 将项目推送到 GitHub
2. 在 [Railway](https://railway.app) 创建新项目
3. 添加 MySQL 数据库服务
4. 部署代码并配置环境变量
5. 完成部署

### 方案 3：传统 VPS 部署

1. 安装 Node.js、Nginx 和 MySQL
2. 克隆项目到服务器
3. 安装依赖：`npm install --production`
4. 配置 `.env` 文件
5. 初始化数据库（如使用MySQL）
6. 使用 PM2 启动：`pm2 start server.js --name noir-agency`
7. 配置 Nginx 反向代理（参考 `nginx.conf.example`）
8. 添加 SSL 证书（使用 Let's Encrypt）

---

## 🔧 技术栈

### 后端
- **运行时**: Node.js
- **框架**: Express.js
- **数据库**: MySQL 2 / JSON文件
- **中间件**: CORS、dotenv

### 前端
- **标记语言**: HTML5
- **样式框架**: Tailwind CSS (CDN)
- **图标**: Material Symbols
- **字体**: Google Fonts（国内镜像加速）
- **交互**: 原生 JavaScript

### 开发工具
- **热重载**: Nodemon (开发环境)
- **进程管理**: PM2 (生产环境)

---

## ⚙️ 配置说明

### 端口配置
- 默认端口：3000
- 如果端口被占用，系统会自动尝试3001、3002等
- 可在 `.env` 文件中修改 `PORT` 配置

### 性能优化
- Google Fonts 使用国内镜像加速
- 响应式图片加载
- 平滑动画效果

---

## 📝 更新日志

### v1.1.0 (2026-05-29)
- ✨ 新增工作室、新闻、关于、档案页面
- 🎨 统一所有页面导航栏样式
- 🚀 启动页进入按钮改为火箭发射图标
- 📅 所有年份统一为2026
- 🗄️ 集成MySQL数据库支持
- 🔄 新增团队和工作流程管理
- 🖼️ 添加无图片占位显示
- 📱 优化页面加载速度
- 🎯 调整按钮样式和悬停效果
- 📐 修复Hero区域居中问题

### v1.0.0
- 🎉 初始版本发布
- 🛍️ 商品管理功能
- 📰 新闻管理功能
- 🎉 活动管理功能
- 🔐 管理后台

---

## 🤝 常见问题

### Q: 端口被占用怎么办？
A: 系统会自动尝试下一个可用端口，或在 `.env` 中修改 `PORT` 配置。

### Q: 如何重置管理员密码？
A: 
- JSON模式：编辑 `data/admin.json` 文件
- MySQL模式：直接更新数据库中的 `admins` 表

### Q: 数据会在重启后丢失吗？
A: 不会！数据持久化存储在JSON文件或MySQL数据库中。

### Q: 可以同时使用JSON和MySQL吗？
A: 不可以，系统会根据配置自动选择一种存储模式。

### Q: 如何备份数据？
A:
- JSON模式：备份整个 `data/` 目录
- MySQL模式：使用 mysqldump 或其他数据库备份工具

---

## 📞 获取帮助

如有问题，请检查：

1. Node.js 是否正确安装（运行 `node --version`）
2. `npm install` 是否成功完成
3. 查看终端日志输出
4. 检查 `.env` 文件配置是否正确
5. MySQL模式下确认数据库服务是否启动

---

## 📄 许可证

MIT License

---

🎉 祝你使用愉快！欢迎访问 NOIR 数字创意工作室！
