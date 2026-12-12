# Sharingunic 义乌外贸独立站 — 后台维护与日常运营指南

欢迎使用 Sharingunic 独立站维护手册！本网站采用**纯静态网页架构**（无需数据库、无需复杂后台、零服务器维护费），托管在 GitHub 上，**修改并保存后约 1 分钟即可自动生效上线**。

即使你完全不懂编程，只要按照本指南的步骤操作，就能轻松完成文案修改、图片替换、联系方式更新和询盘表单升级。

---

## ⭐ 推荐：使用可视化中文维护后台（最简单，无需改代码）

为了方便日常运营，网站已内置**中文可视化维护后台**，同事无需看懂代码即可直接改文案、换图片、改联系方式并一键上线：

- **线上后台入口**：[`https://sharingunic.com/admin.html`](https://sharingunic.com/admin.html)（已设置禁止搜索引擎收录）

### 后台使用步骤（3 步上线）：
1. **首次配置 Token（仅需一次）**：
   - 打开 `https://sharingunic.com/admin.html`，点击右上角 **“⚙️ 发布设置”**。
   - 仓库默认已填 `minicksolution-a11y/sharingunic-website`，分支为 `main`。
   - 粘贴你的 **GitHub Personal Access Token**（需勾选 `repo` 权限，仅保存在当前浏览器本地，不会上传第三方），点击保存。
2. **可视化修改内容**：
   - **基础信息与联系方式**：直接修改品牌名、邮箱（默认 `info@sharingunic.com`）与 WhatsApp 号码（默认 `8618257088051`）。
   - **多语言文案管理**：点击 **EN / ES / IT / 中文** 标签，直接编辑 3 张首屏轮播文案、6 大品类介绍、佣金阶梯与客户评价。
   - **官网图片管理**：粘贴新图片 URL（或本地路径如 `images/banner-1.jpg`），实时预览 3 张轮播大图与 6 张品类图。
3. **一键发布上线**：
   - 点击右上角 **“🚀 一键发布到线上网站”**，系统会自动提交更新到 GitHub `main` 分支，等待 **约 1 分钟** 后刷新 `https://sharingunic.com` 即可生效。
   - 如暂未配置 Token，也可点击 **“⬇️ 下载配置文件（备用）”** 导出最新的 `i18n.js` 交由技术人员或手动上传至 GitHub。

---

## 一、网站文件结构说明

网站核心由以下 4 个文件组成（位于项目根目录）：

| 文件名 | 负责内容 | 日常修改频率 |
| :--- | :--- | :--- |
| **`index.html`** | **网页骨架与图片**：决定页面有哪些板块、图片地址、WhatsApp/邮箱链接、佣金数字以及询盘表单结构。 | ⭐⭐⭐⭐ 经常（换图片、改联系方式/表单） |
| **`i18n.js`** | **多语言文案库**：存放网站全部 **4 种语言**（英文 `en`、西班牙语 `es`、意大利语 `it`、中文 `zh`）的文字内容。 | ⭐⭐⭐⭐ 经常（改标题、介绍、佣金文案） |
| **`styles.css`** | **外观与排版样式**：控制网站配色、字体、按钮样式、轮播图动画以及手机端自适应布局。 | ⭐ 偶尔（通常无需改动） |
| **`main.js`** | **交互逻辑**：负责自动识别访客浏览器语言、语言切换按钮、顶部轮播图自动播放，以及询盘表单提交后的跳转逻辑。 | ⭐⭐ 偶尔（改 WhatsApp/邮箱提交目标或升级表单） |

> 💡 **小白记忆口诀**：改文字找 `i18n.js`，换图片和链接找 `index.html`，改表单提交逻辑找 `main.js`。

---

## 二、日常内容维护指南

### 1. 如何修改文案与多语言（EN / ES / IT / 中文）

网站的文字由 `i18n.js` 统一管理，打开 `i18n.js` 后可以看到 4 个语言区块：
- `en: { ... }` —— 英文（默认语言）
- `es: { ... }` —— 西班牙语
- `it: { ... }` —— 意大利语
- `zh: { ... }` —— 中文

**修改步骤**：
1. 打开 `i18n.js`，按 `Ctrl + F`（Mac 为 `Cmd + F`）搜索你想修改的某句英文或中文。
2. 只修改**冒号右侧双引号 `""` 里面的文字**，**不要修改左侧的英文键名**（如 `"slider.s1Title"`），也**不要删掉行尾的逗号 `,`**。
3. 记得同步修改 `en`、`es`、`it`、`zh` 四个区块中对应的同一条键名，保持四语一致。

**示例**：
```javascript
// ✅ 正确改法：只改引号里的内容
"slider.s1Title": "FROM YIWU TO THE WORLD",

// ❌ 错误改法：删掉了引号或逗号，会导致整站多语言失效
"slider.s1Title": FROM YIWU TO THE WORLD
```

> ⚠️ **注意**：`index.html` 中也保留了一份英文默认文案（用于搜索引擎 SEO 抓取）。如果你修改了核心标题或描述（例如第 7 行的 `<meta name="description" ...>`），建议同步在 `index.html` 里也更新一下。

---

### 2. 如何替换自己的真实义乌市场 / 仓库 / 产品图片

目前网站使用的是 Unsplash 高清占位图，强烈建议逐步替换为你自己的**真实义乌商贸城实拍、仓库验货图、产品实拍图**，能大幅提升海外买家的信任感。

#### 推荐做法：使用本地 `images` 文件夹
1. 在网站根目录下新建一个名为 `images` 的文件夹。
2. 将你的图片压缩后放入 `images/`（建议每张图控制在 **300KB 以内**，格式用 `.jpg` 或 `.webp`，文件名只用英文和数字，如 `warehouse.jpg`、`scarves.jpg`）。
   - **顶部轮播大图**（3 张）：建议横向宽图，尺寸约 `1920 × 900` 像素。
   - **产品分类图**（6 张）：建议尺寸约 `800 × 600` 像素。
   - **服务/验货实拍图**（2 张）：建议尺寸约 `900 × 650` 像素。
3. 打开 `index.html`，找到对应的图片位置，把 `https://images.unsplash.com/...` 替换成 `images/你的图片名.jpg`。

#### `index.html` 中所有图片位置一览：
- **顶部轮播图（共 3 张）**：搜索 `class="slide-bg"`（约第 75、91、107 行）
  ```html
  <!-- 修改前 -->
  <div class="slide-bg" style="background-image: url('https://images.unsplash.com/...');"></div>
  <!-- 修改后 -->
  <div class="slide-bg" style="background-image: url('images/banner-1.jpg');"></div>
  ```
- **6 大核心产品类目图**：搜索 `alt="Scarves and Shawls"` 等（约第 173–213 行）
  - 围巾披肩：`Scarves and Shawls`
  - 帽子：`Hats and Caps`
  - 手套冬装：`Gloves and Winter Gear`
  - 时尚饰品：`Fashion Jewelry`
  - 玩具礼品：`Toys and Seasonal Gifts`
  - 其他义乌商品：`Other Yiwu Products`
  ```html
  <!-- 修改后示例 -->
  <img src="images/scarves.jpg" alt="Scarves and Shawls" loading="lazy" />
  ```
- **义乌采购与仓库质检实拍图（共 2 张）**：搜索 `alt="Yiwu Sourcing & Factory Direct"` 和 `alt="Quality Control and Warehousing"`（约第 236、258 行）。

---

### 3. 如何修改联系方式（WhatsApp / 邮箱）

当前配置的联系方式为：
- **邮箱**：`info@sharingunic.com`
- **WhatsApp**：`+86 182 5708 8051`（链接格式为 `8618257088051`）

如需更换，请使用编辑器的**全局查找替换**功能，修改以下 **2 个文件**：
1. **`index.html`**：
   - 搜索并替换全部 `info@sharingunic.com`（顶部栏、联系板块、页脚）。
   - 搜索并替换全部 `8618257088051` 和 `+86 182 5708 8051`（顶部栏、轮播按钮、联系板块、页脚、右下角悬浮 WhatsApp 按钮）。
2. **`main.js`**：
   - 第 178 行：将 `https://wa.me/8618257088051?text=...` 中的手机号改为新号码。
   - 第 184 行：将 `mailto:info@sharingunic.com?...` 中的邮箱改为新邮箱。

---

### 4. 如何修改佣金比例（如 3%–5%）

佣金数字同时出现在页面结构与多语言文案中，修改时需检查以下 **2 个文件**：
1. **`index.html`**：搜索 `3%–5%`、`4%–5%`、`3%`（主要在第 7、25、79、142、323、332、351、358 行），替换为新的比例。
2. **`i18n.js`**：搜索 `3%–5%`（以及 `3%`、`4%`、`5%`），将 4 种语言中的对应比例一并修改。

---

## 三、一键更新上线流程（1 分钟自动生效）

网站代码托管在 GitHub 仓库：`https://github.com/minicksolution-a11y/sharingunic-website`

你可以任选以下两种方式之一更新网站：

### 方式 A：直接在 GitHub 网页端编辑（最简单，推荐小白）
1. 打开 GitHub 仓库页面：`https://github.com/minicksolution-a11y/sharingunic-website`
2. 点击要修改的文件（如 `i18n.js` 或 `index.html`）。
3. 点击右上角的 **铅笔图标（Edit this file）** 直接在线修改。
4. 如需上传新图片：在仓库首页点击 **Add file → Upload files**，把图片拖入即可（建议先进入 `images` 文件夹再上传）。
5. 点击右上角绿色按钮 **Commit changes...**，填写一句修改备注（例如“更新联系邮箱”），点击确认提交。
6. 等待 **约 1 分钟**，刷新你的网站即可看到最新内容！

### 方式 B：在本地电脑用 Git 推送（适合批量改图或本地预览）
在本地修改完文件后，打开终端（Terminal），依次执行以下 3 条命令：

```bash
cd /Users/lemy/.gemini/antigravity/scratch/sharingunic-website
git add .
git commit -m "update website content"
git push origin main
```

推送成功后，等待约 1 分钟刷新网站即可生效。

---

## 四、询盘表单升级建议（免费直达邮箱 `info@sharingunic.com`）

### 为什么要升级？
目前网站的询盘表单采用的是 `mailto:` + WhatsApp 跳转方案：客户点击提交后，会唤起客户电脑/手机自带的邮件客户端。如果客户电脑没装 Outlook/Mail，可能会放弃发送。

**升级后效果**：客户在网页上填完表单点击提交，系统直接通过云端把询盘内容发送到 **`info@sharingunic.com`**，客户无需打开任何邮件软件，询盘转化率更高！

以下推荐两个**永久免费额度充足**的零后端表单服务（二选一即可）：

---

### 方案 1：Web3Forms（最推荐，无限表单、每月 250 封免费，无需注册复杂后台）

1. 打开官网：[https://web3forms.com](https://web3forms.com)
2. 点击 **Create your Access Key**，输入接收邮箱 `info@sharingunic.com`。
3. 去 `info@sharingunic.com` 邮箱查收邮件，复制里面的一串 **Access Key**（例如 `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`）。
4. 打开 `index.html`，找到 `<form class="quote-form" id="quoteForm">`（约第 444 行），修改为：
   ```html
   <form class="quote-form" id="quoteForm" action="https://api.web3forms.com/submit" method="POST">
     <input type="hidden" name="access_key" value="把这里替换成你的Access Key" />
     <input type="hidden" name="subject" value="New Sourcing Inquiry from Sharingunic Website" />
     <!-- 保留原有的输入框即可 -->
   ```
5. 打开 `main.js`，把第 160–186 行的 `quoteForm.addEventListener('submit', ...)` 整段注释掉或删除（或者改为 `fetch` 异步提交，保留 WhatsApp 快捷按钮）。
6. 保存并推送到 GitHub，测试提交一次即可在 `info@sharingunic.com` 收到询盘邮件！

---

### 方案 2：Formspree（老牌稳定，每月 50 封免费）

1. 打开官网：[https://formspree.io](https://formspree.io)，用 `info@sharingunic.com` 免费注册。
2. 点击 **+ New Form**，创建一个新表单，获取专属提交地址，格式如：`https://formspree.io/f/abcdefgh`。
3. 打开 `index.html`，将 `<form class="quote-form" id="quoteForm">` 改为：
   ```html
   <form class="quote-form" id="quoteForm" action="https://formspree.io/f/你的表单ID" method="POST">
   ```
4. 同上，在 `main.js` 中移除 `e.preventDefault()` 和 `mailto:` 跳转逻辑，保存推送即可生效。

---

## 五、日常运营小贴士

- **修改前先备份**：如果要在本地大改 `i18n.js` 或 `index.html`，建议先复制一份留底；在 GitHub 网页端改错了也不用慌，GitHub 的 **History（历史记录）** 可以随时一键回退到上一个正常版本。
- **定期检查手机端显示**：海外买家（尤其是西班牙、意大利客户）经常通过 WhatsApp 链接在手机上打开网站，每次换完大图或改完标题后，建议用手机浏览器打开看一眼排版是否美观。
- **善用 WhatsApp 快捷入口**：如果收到邮件询盘，建议在 24 小时内同时通过邮件和 WhatsApp 跟进，成单率最高。
