# DenSC HTML 游戏空间

一个简单的公开 HTML 游戏托管网站：
- 首页提供「上传」和「游玩」两个入口。
- 上传需要服务器端管理员密码。
- 仅允许上传 `.html` / `.htm`，最大 10 MB。
- 新文件覆盖 Supabase Storage 中的 `games/current.html`。
- 所有人无需密码即可游玩。
- 游戏通过带 sandbox 限制的 iframe 打开。

## 重要安全说明

1. `ADMIN_PASSWORD` 和 `SUPABASE_SERVICE_ROLE_KEY` 只能放在 Vercel 的服务器环境变量中，绝对不要写入网页代码或提交到 GitHub。
2. 用户提供的 HTML 会执行脚本，因此游玩页使用 sandbox iframe，且不授予 `allow-same-origin`。部分依赖同源存储、弹窗或特殊浏览器权限的游戏可能无法正常运行。
3. 公开存储意味着任何人都能读取当前游戏文件。上传者应确保自己有权发布该 HTML。
4. 上传密码曾在聊天中发送，正式上线前建议换成新的高强度密码。

## 一、创建 Supabase 存储空间

1. 打开 https://supabase.com/ 并注册/登录。
2. 创建一个项目，记下 Project URL。
3. 进入 Storage，创建 bucket，名称必须是 `games`。
4. 将 bucket 设置为 **Public**。
5. 进入 Project Settings -> API，复制 `service_role` key（不要复制 anon key）。
6. 在 Storage 中确认 `games` bucket 可公开读取。

## 二、部署到 Vercel

1. 将此项目文件上传到 GitHub 仓库根目录（`DenSC`）。
2. 打开 https://vercel.com/ ，使用 GitHub 登录。
3. 点击 Add New -> Project，导入 `xdd65355-glitch/DenSC`。
4. Framework 选择 Next.js，Root Directory 保持 `./`。
5. 在 Environment Variables 添加以下变量：

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 的 service_role key |
| `ADMIN_PASSWORD` | 你自己的管理员密码 |
| `NEXT_PUBLIC_GAME_HTML_URL` | `https://你的项目.supabase.co/storage/v1/object/public/games/current.html` |

5. 点击 Deploy。

## 三、上传游戏

部署成功后打开网站 -> 上传，输入管理员密码，选择 HTML 文件即可。新文件会直接覆盖旧文件。点击游玩即可公开打开。

## 本地运行

```bash
npm install
cp .env.example .env.local
npm run dev
```

本地 `.env.local` 填入真实环境变量后，访问 http://localhost:3000。
