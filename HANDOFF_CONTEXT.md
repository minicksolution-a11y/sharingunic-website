# Sharingunic 义乌外贸采购代理独立站 — 项目交接与上下文摘要

> 本文档可直接提供给其他 AI 智能体工具（如 Claude、Cursor、ChatGPT、Codex 等）用于无缝接手本项目的后续开发、视觉优化与运维。

---

## 1. 业务背景与品牌定位
- **品牌英文名**：`Sharingunic`
- **业务类型**：义乌外贸采购代理（Yiwu Sourcing Agent / China Sourcing Agent），主要吸引全球 B 端客户采购/买货。
- **现有真实客户市场**：全球市场均可接，目前已有成熟客户集中在 **西班牙、意大利**（注重欧盟合规 CE/EN71/REACH、低 MOQ 混批拼柜、DDP 到门）。
- **核心优势品类**：
  1. 围巾与披肩（Scarves & Shawls）
  2. 帽子与帽饰（Hats & Caps）
  3. 手套与冬季配饰（Gloves & Winter Gear）
  4. 时尚饰品与配件（Fashion Jewelry & Accessories）
  5. 玩具与节庆礼品（Toys & Seasonal Gifts）
  6. 义乌全品类按图代采兜底
- **收费模式**：前期找货报价免费（Free Sourcing），下单后收取 **3%–5% 透明阶梯佣金**，无隐藏加价。
- **联系方式**：
  - 邮箱：`info@sharingunic.com`
  - WhatsApp：`0086 18257088051`（国际链接：`https://wa.me/8618257088051`）
  - 所在地：中国浙江省义乌市（Yiwu, Zhejiang, China）

---

## 2. 参考网站与视觉审美要求
- **参考网站**：结合 `https://jingsourcing.com/`（清晰转化漏斗、透明收费、5 步流程）与 `https://www.rz-sourcing.com/`（全宽动态轮播 Hero Banner、专业服务与品类展示）。
- **用户明确的视觉偏好**：
  - **拒绝表格化、纯文字卡片的廉价模板感**。
  - **整体色调偏浅色通透**：纯净白 `#ffffff` + 冰蓝灰 `#f5f8fc` 基底，商务信任蓝 `#1d63b8` 主色 + 暖橙 `#f08a24` 局部点缀，不要太深沉。
  - **首屏动态轮播 Banner**：仿 RZ Sourcing，3 屏高清大图自动轮播（Ken Burns 推进动效）+ 文字分层入场动画 + 居中胶囊按钮 + 透明悬浮导航栏（滚动后变白底吸顶）。
  - **经典 SVG 按钮图标**：所有按钮与联系方式卡片均配对经典矢量 SVG 图标（纸飞机、四宫格、WhatsApp、文档、右箭头、信封、定位），且图标与 `data-i18n` 文本分离以防多语言切换覆盖。
  - **多语言自适应**：内置 EN / ES / IT / 中文 4 语种，首次访问按 `navigator.languages` 自动适配，支持顶部国旗手动切换并持久化至 `localStorage`。
  - **手机端已做深度响应式优化**（消除横向溢出、紧凑头部、2×2 数据条、左对齐横向时间轴卡片）。

---

## 3. 代码仓库、线上地址与文件清单
- **本地项目目录**：`/Users/lemy/.gemini/antigravity/scratch/sharingunic-website`
- **GitHub 仓库**：`https://github.com/minicksolution-a11y/sharingunic-website`（分支：`main`）
- **正式线上网址**：
  - 官网首页：`https://sharingunic.com`
  - 同事可视化维护后台：`https://sharingunic.com/admin.html`（已加 `noindex, nofollow`）
- **核心文件**：
  - `index.html`：主站结构（动态轮播 Banner、品类画廊、左右图文交替叙事、5 步时间轴、透明分栏收费、西班牙/意大利客户案例、询盘表单、WhatsApp 悬浮按钮）
  - `styles.css`：浅色通透视觉样式、轮播文字动画与 PC/移动端响应式样式
  - `i18n.js`：EN / ES / IT / 中文 4 语种完整翻译词库
  - `main.js`：多语言自动检测与切换、导航滚动吸顶、轮播控制、表单邮件/WhatsApp 跳转
  - `admin.html`：面向非技术同事的中文可视化维护后台（支持改联系方式、四语文案、替换图片预览，并集成 GitHub Contents API 一键发布上线）
  - `MAINTENANCE.md`：小白友好的网站后台维护与日常运营手册
  - `CNAME`：`sharingunic.com`
- **已沉淀的全局 Skill**：`/Users/lemy/.gemini/config/skills/b2b-website-visual-optimization/SKILL.md`

---

## 4. 域名、DNS 与部署现状
- **托管平台**：GitHub Pages（`main` 分支根目录，推送后约 1 分钟自动部署）。
- **阿里云 DNS 解析（已生效，企业邮箱未动）**：
  - `@` A 记录：已指向 GitHub Pages 4 个 IP（`185.199.108.153` / `109` / `110` / `111`）
  - `www` CNAME：已指向 `minicksolution-a11y.github.io`
  - 企业邮箱记录（`@ MX`、`@ TXT`、`mail/smtp/pop3`、`yiwu`）完好保留。
- **Cloudflare 接入**：
  - 已在 Cloudflare 账号（`Lemy.honorpacking@gmail.com`）添加 `sharingunic.com`（免费版）并自动扫描导入全部记录，分配的 NS 为 `etienne.ns.cloudflare.com` 与 `jo.ns.cloudflare.com`。
  - 已在阿里云提交 NS 修改，如尚未完成生效可检查 Cloudflare 激活状态。

---

## 5. 后续可继续推进的任务建议
1. **替换真实实拍素材**：将 Unsplash 占位图替换为义乌国际商贸城、仓库质检、装柜及围巾/帽子/手套/饰品/玩具的真实实拍图。
2. **接入免客户端表单后端**：按 `MAINTENANCE.md` 接入 Web3Forms 或 Formspree，使客户提交表单直接发送邮件到 `info@sharingunic.com`。
3. **SEO 与内容扩展**：增加 Blog / Yiwu Market Guide 文章页或独立产品分类子页，配合 Google SEM / SEO 获客。
