# Sharingunic 义乌外贸采购代理独立站 — 项目交接与本地接手上下文

> 本文档已更新至最新线上状态（**8 大分类、53 个产品/系列、独立目录页 `products.html` + 精简首页 + 全站 JSON-LD**）。
> 在你的 **本地 Windows 电脑** 新建本地对话后，直接把本文件丢给智能体即可无缝接手，并调用本机 **`codex` CLI (`image_gen`)** 生图。

---

## 1. 业务背景与品牌定位
- **品牌英文名**：`Sharingunic`
- **业务类型**：义乌外贸采购代理（Yiwu Sourcing Agent / China Sourcing Agent），服务全球 B 端买家（核心成熟市场为 **西班牙、意大利及欧盟**，注重 CE/EN71/REACH 合规、低 MOQ 混色混批、OEM 定制标签与 DDP 到门）。
- **收费模式**：前期找货报价免费（Free Sourcing），下单后收取 **3%–5% 透明阶梯佣金**，无隐藏加价。
- **联系方式**：
  - 邮箱：`info@sharingunic.com`
  - WhatsApp：`0086 18257088051`（`https://wa.me/8618257088051`）
  - 所在地：中国浙江省义乌市（Yiwu, Zhejiang, China）

---

## 2. 网站架构与最新文件清单
- **GitHub 仓库**：`https://github.com/minicksolution-a11y/sharingunic-website`（分支：`main`，推送后约 1 分钟自动部署至 GitHub Pages）
- **正式线上网址**：
  - 首页（精简版，807 行）：`https://sharingunic.com/`
  - 完整产品目录页（53 个产品/系列）：`https://sharingunic.com/products.html`
  - 可视化维护后台：`https://sharingunic.com/admin.html`（已加 `noindex, nofollow`）
- **核心文件**：
  - `index.html`：精简首页（3 屏 Ken Burns 轮播 Hero、顶部 `Products ▾` 分类下拉菜单、6 大类图片导航、6 款精选代表作精简卡片、服务、5 步流程、透明收费、客户案例、询盘表单、精简 `JSON-LD`）。
  - `products.html`：独立完整产品目录页（含顶部 `Products ▾` 下拉菜单、分类筛选条 `?cat=...`、全部 **53 个产品/系列卡片** 及完整 `application/ld+json` `schema.org/Product` 结构化数据）。
  - `styles.css`：浅色通透商务风（`#ffffff` / `#f5f8fc` 基底、`#1d63b8` 信任蓝、`#f08a24` 暖橙点缀）、下拉菜单、精简卡片、目录筛选条与移动端响应式样式。
  - `i18n.js`：EN / ES / IT / 中文 4 语种完整翻译词库（默认英文，首次访问按浏览器语言自动适配并持久化）。
  - `main.js`：多语言切换、导航吸顶、移动端下拉菜单折叠、轮播控制、缩略图切换、`products.html?cat=...` 实时分类筛选。
  - `images/products/`：全部产品实拍图、去字图与欧洲模特图（800×800 / 900×900 JPG）。

---

## 3. 当前已上架产品总览（共 8 大分类、53 个产品/系列）

| 分类标识 (`?cat=`) | 英文分类名 | 当前数量 | 款号范围 | 备注 |
|---|---|---|---|---|
| `scarves` | Winter Scarves | 6 | `YF-SC160`–`YF-SC165` | 均配欧洲冬日模特主图 + 无中文字多色集合图 |
| `shawls` | Shawls & Ponchos | 6 | `SU-SH01`–`SU-SH06` | 均配欧洲街拍模特主图 + 原图缩略图 |
| `hats` | Summer Straw Hats | 8 | `SU-HT07`–`SU-HT75` | 均配地中海海滨模特主图 + 原图缩略图 |
| `gloves` | Winter Gloves | 9 | `SU-GL01`–`SU-GL09` | 均配欧洲冬日模特主图 + 原图缩略图 |
| `jewelry` | Fashion Jewelry | 8 | `SJ-ER101`–`SJ-BR102` | 耳饰/戒指/手链，均配模特佩戴图 + 原图 |
| `toys` | Plush Toys | 5 | `XT-F1-070-1` 等 | 均配场景主图 + 工厂原图 |
| `squishy` | Squishy & Fidget Toys | 10 | `SU-SQ01`–`SU-SQ14`（部分已按主题合并多 SKU） | 全部已去除中文字与水印，含英文展示盒与真实装箱参数 |
| `stationery` | Stationery & DIY Pens | 1 | `SU-ST01` | 3D 神奇爆米花画笔 12 色套装（4 张纯英文实拍） |

---

## 4. 后续上新与开发的硬性规范（本地智能体必读）
1. **图片与默认页零中文字**：
   - 所有上传到网站的图片**绝对不能出现中文字、中文水印或中文装箱栏**；默认英文 HTML 页面也禁止出现中文字。
   - **生图工具优先级（本地 Windows 环境）**：本机已安装 `codex` CLI（`C:\Users\Administrator\AppData\Roaming\npm\codex.ps1`），请优先通过本地 `codex` CLI 调用 Codex 内置的 `image_gen` 工具进行去字/模特图/场景图生成。
2. **不同款式独立上架**：
   - 每款有独立款号、对应的 GPT 露脸场景主图、实拍副图、四语标题和询价链接。只有同款配色或同款不同角度可以共用一张卡。帽型、帽檐、帽带、图案、装饰、手套结构或套装内容不同，分别上架。不要按同一主题或目录合并。
   - 发布前逐款对照实拍检查主图。草帽只显示一圈连续的帽檐。软檐按实物自然弯曲，两侧略垂，避免拉成水平直线。检查两侧及耳旁是否多层、断裂或翻折，核对系带末端数量、蝴蝶结及装饰位置。发现异常先重做再发布。
3. **AI 智能体 / GEO 收录优化**：
   - 每个新产品都必须同步写入 `products.html` 的 `<script type="application/ld+json">` `@graph`（`@type: "Product"` + `AggregateOffer` + `sku` + `material` + `image`）以及卡片的 `itemscope`/`itemprop` 微数据与语义化 `alt` 描述。
4. **同步更新计数与四语种**：
   - 上新后同步更新 `index.html`、`products.html`、`i18n.js` 中的总产品数（当前 `53` / `53+`）及对应分类计数，并补齐 EN / ES / IT / 中文 四语种词条，运行 `node --check i18n.js` 校验后推送 `origin main`。
