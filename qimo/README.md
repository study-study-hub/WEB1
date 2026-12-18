# 雪域拾遗 · 藏族文化

《Web 前端开发》期末考核作品 —— 弘扬中国传统文化主题网站（子标题：从一幅唐卡，到一碗酥油茶）。

纯手写 HTML + CSS + 原生 JavaScript，**未使用任何第三方框架**。

## 快速预览

直接双击 `index.html` 即可在浏览器中打开（所有资源都是相对路径，离线可用）。

如需更接近线上环境，可在本目录执行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 目录结构

```
tibetan-culture/
├── index.html            首页
├── heritage.html         非遗技艺（唐卡 / 藏戏 / 藏香 / 雕版 / 格萨尔）
├── architecture.html     建筑居所（碉楼 / 藏寨 / 布达拉宫 / 色彩）
├── festival.html         节庆仪礼（洛萨 / 雪顿 / 望果 / 赛马）
├── cuisine.html          饮食日常（酥油茶 / 糌粑 / 青稞酒 / 甜茶馆）
├── about.html            关于本站 + 演示视频 + 留言表单
├── ai.txt                全部 AI 提示词记录（考核要求）
├── README.md             本文件
├── css/
│   └── style.css         全站统一样式表（含设计变量、组件、响应式）
├── js/
│   └── main.js           轮播、菜单、音乐、表单校验、滚动动画等
├── images/               12 张原创插画（已压缩）
├── audio/
│   └── snowland-ambient.wav   原创背景音乐（约 60 秒，循环）
└── videos/
    └── README.txt        演示视频放置说明（把你录的 demo.mp4 放这里）
```

## 页面与技术点对照

| 考核要求 | 实现位置 |
| --- | --- |
| 首页 + 2 个以上子页面 | 6 个页面，导航互通 |
| 导航栏、图文展示、卡片、图片排版 | 全站；首页卡片区、各内容页 feature / float 图文 |
| CSS 选择器、盒模型、浮动/弹性布局 | `css/style.css`：float 环绕、flex 分栏、grid 卡片 |
| 背景样式、边框、hover 交互 | 首屏渐变遮罩、卡片悬停、导航下划线 |
| 表格 | 非遗名录、建筑对比、食物表、技术点表 |
| 无序 / 有序列表 | 做客礼节、唐卡工序、打茶步骤 |
| 表单控件 | `about.html#message`（text / email / tel / select / radio / checkbox / textarea） |
| 音频 | 页头“背景音乐”按钮，控制 `audio/snowland-ambient.wav` |
| 视频 | `about.html#video`，检测 `videos/demo.mp4` 并在线播放 |
| 动画 | 首屏上浮、滚动淡入、轮播过渡、经幡播放指示条 |
| JavaScript 交互 | 轮播、移动菜单、表单校验、返回顶部、藏语卡片、章节导航高亮 |
| 页脚版权 / 人员 / 联系方式 | 每页统一页脚 |

## 上交前需要替换的三处

1. **邮箱**：`xueyushiyi@example.com` 是占位地址，请替换成你自己的邮箱。
   在 6 个 HTML 文件中搜索替换即可。
2. **演示视频**：把 3 分钟以内、压缩到 10 MB 以下的视频命名为 `demo.mp4`，放入 `videos/` 文件夹，
   刷新 `about.html` 后视频会自动出现（未上传时显示友好提示，不会报错）。
3. **GitHub 链接**：如果在页面上展示仓库地址，记得换成你自己的真实链接，避免空链接。

## 发布到 GitHub Pages

```bash
cd tibetan-culture
git init
git add .
git commit -m "feat: 雪域拾遗 藏族文化主题网站"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

推送后在仓库 `Settings → Pages` 中：
- Source 选择 `Deploy from a branch`
- Branch 选择 `main`，目录选择 `/ (root)`
- 保存后等待 1—2 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/`

注意：首页必须是根目录下的 `index.html`，路径中的大小写要与仓库一致（Linux 环境区分大小写）。

## 说明

- 站内插画与背景音乐均由 AI 依据 `ai.txt` 中的提示词原创生成，未使用网络图库素材；
- 文字内容参考中国非物质文化遗产网、联合国教科文组织非遗名录等公开资料整理；
- 图片已压缩至 200—400 KB，整站体积约 4 MB，适合直接部署到 GitHub Pages。