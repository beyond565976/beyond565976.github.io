# beyond565976.github.io

个人微缩世界、3D 互动游戏与公开网页作品汇总主页：  
https://beyond565976.github.io/

## 如何新增一个作品卡片

1. 将封面与实机截图放到 `assets/covers/` 目录。
2. 编辑根目录 `projects.json`，新增一项（支持自动生成新的分类标签）：

```json
{
  "id": "my-new-game",
  "title": "新游戏名称",
  "subtitle": "English Subtitle",
  "category": "3D 互动沙盒",
  "badge": "在线可玩",
  "date": "2026",
  "url": "https://beyond565976.github.io/my-new-game-web/",
  "accent": "#5dd4c8",
  "description": "一两句话介绍这个世界或小游戏的玩法与亮点。",
  "highlights": ["亮点一", "亮点二", "亮点三"],
  "controls": "操控方式简介",
  "screenshots": [
    { "src": "assets/covers/new-cover.jpg", "caption": "主视觉截图说明" }
  ]
}
```

3. 首页放映台和游戏分类在 `content.js` 的 `spotlight`、`collections` 中维护。新游戏没列入分类时，会按 `category` 归类，含“街机”或“飞行”的进“飞行与街机”，其余进“灯火与风景”。
4. 在主页仓库根目录用 Node.js 22.12+ 和 `cwebp`（macOS 可用 `brew install webp`）运行 `node thumbnails.mjs`，同步 `assets/thumbs/`。仅更新某款封面时可运行 `node thumbnails.mjs my-new-game`。游戏工作区发布脚本会自动为本批游戏执行此步。详情页仍使用原图。
5. 一起提交卡片和预览图，`git push origin main` 后 GitHub Pages 会自动刷新主页。
