# 个人技术主页部署指南（GitHub Pages 免费上线）

本文件夹（`portfolio/`）采用纯 **HTML5 + CSS3 + 原生 JavaScript** 构建，无需 Node.js、无需编译打包，既可以本地双击直接预览，也可以 3 分钟免费部署到 **GitHub Pages**，生成一个稳定、无广告的在线个人作品集网址放进求职简历。

---

## 一、上线前必做的 2 项个性化修改

### 1. 修改个人信息（邮箱、GitHub 链接等）
用任意编辑器（如记事本 / VS Code）打开 `script.js`，修改文件最顶部的 `PROFILE_CONFIG` 即可全局生效：

```javascript
const PROFILE_CONFIG = {
  name: "陈柔羽",
  subtitle: "2027 届应用统计学本科 · 广州数据分析 / 统计建模 / 风险控制实习",
  email: "3157282415@qq.com",
  githubUrl: "https://github.com/chenrouyu761-netizen",
  resumeUrl: "assets/resume.pdf",
  // ...
};
```

### 2. 放入你的 PDF 简历
将你准备好的个人简历文件重命名为 **`resume.pdf`**，直接放进 `portfolio/assets/` 目录下：

```text
portfolio/
├── index.html
├── styles.css
├── script.js
├── DEPLOY.md
└── assets/
    ├── resume.pdf            <-- 把你的简历 PDF 放这里
    └── charts/               <-- 已自动导入 8 张高清 PNG 图表
```

> 放好后，网页右上角和底部的“下载简历 PDF”按钮即可直接触发简历下载。

---

## 二、本地预览方式

直接打开 `portfolio/` 文件夹，**双击 `index.html`** 即可在 Chrome / Edge 浏览器中完整预览（所有图表、项目详情弹窗、高清大图放大 Lightbox 和一键复制邮箱均支持离线运行）。

---

## 三、上传到 GitHub 并开启 GitHub Pages（两种方法任选其一）

### 方法 A：网页端拖拽上传（零命令行，最简单）

1. 登录 [GitHub](https://github.com/)（若无账号，先用常用邮箱注册，用户名建议用拼音如 `chenrouyu-data`）。
2. 点击右上角 **`+`** -> **`New repository`** 新建仓库：
   - **Repository name**（仓库名）：
     - 推荐直接填 **`chenrouyu761-netizen.github.io`**，这样上线后的网址最短最干净：`https://chenrouyu761-netizen.github.io/`。
     - 或者填 `portfolio`，上线后的网址为：`https://chenrouyu761-netizen.github.io/portfolio/`。
   - 权限选择 **`Public`**（公开仓库才能免费开启 GitHub Pages）。
   - 点击绿色按钮 **`Create repository`**。
3. 在新建好的空白仓库页面，点击蓝色小字 **`uploading an existing file`**。
4. 打开本地 `portfolio/` 文件夹，**全选里面的所有文件与文件夹**（`index.html`、`styles.css`、`script.js`、`DEPLOY.md`、`assets` 文件夹），直接拖进网页虚线框中。
   - 注意：要把 `index.html` 直接放在仓库根目录，不要多套一层 `portfolio/` 文件夹。
5. 等进度条上传完毕，点击底部绿色按钮 **`Commit changes`**。
6. 开启 GitHub Pages：
   - 点击仓库顶部菜单栏的 **`Settings`**（设置）。
   - 在左侧栏找到 **`Pages`**。
   - 在 **Build and deployment -> Branch** 下，将 `None` 改为 **`main`**，右侧文件夹保持 **`/ (root)`**，点击 **`Save`**。
7. 等待 **1–2 分钟** 后刷新该页面，顶部会出现绿色提示框：
   > **Your site is live at `https://你的用户名.github.io/`**
   点击即可访问你的在线个人作品集！

---

### 方法 B：使用 Git 命令行推送（适合后续频繁更新）

在 `portfolio/` 文件夹内右键打开终端（PowerShell / Git Bash），依次执行：

```bash
git init
git add .
git commit -m "feat: publish data analytics portfolio"
git branch -M main
git remote add origin https://github.com/chenrouyu761-netizen/chenrouyu761-netizen.github.io.git
git push -u origin main
```

推送完成后，按方法 A 的第 6 步在仓库 **`Settings -> Pages`** 中确认 Branch 为 `main` 即可上线。

---

## 四、把在线网址放进简历的小技巧

- 建议放在简历顶部的个人信息栏，与电话、邮箱并列，例如：
  - **个人作品集**：`https://你的用户名.github.io/`（附端到端项目报告与可视化图表）
- 导出 PDF 简历时，确保该网址为**可点击超链接**，方便 HR 与业务面试官在电脑上直接点开查看你的 SQL/Python 实战成果与高清图表。
