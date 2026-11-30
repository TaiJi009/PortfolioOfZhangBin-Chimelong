# PortfolioOfZhangBin-Chimelong

长隆「AI 美术师（资产设计）」岗位投递作品集网站：长隆 IP 角色从**原形象 → AI 演绎再设计 → 资产落地**的全流程展示。

**在线访问：https://taiji009.github.io/PortfolioOfZhangBin-Chimelong/**

## 内容结构

| 区块 | 内容 |
|---|---|
| Hero | 定位 + 主视觉（小精灵四视图全家桶设定板） |
| 再设计流程 | 源形象研究 → 演绎 → 生成筛选 → 资产化四步方法论 |
| 角色资产画廊 | 14 角色全覆盖：原形象 ↔ 再设计对比滑块 + 设定板灯箱 |
| 妹猪系列 | 第二 IP 轨预告（制作中） |
| 联系 | 微信 / 邮箱 / 个人主页 |

## 技术栈

React 19 + TypeScript + Vite 8 + Tailwind CSS 4，纯前端静态站，无后端。

```
├── frontend/     # 前端源码（构建输出到 ../docs）
├── scripts/optimize-images.sh   # 源图 → WebP 优化管线（sips + cwebp）
├── docs/         # 构建产物（CI 生成，不入库）
└── .github/workflows/deploy.yml # push main 自动构建部署 Pages
```

## 本地开发

```bash
cd frontend
npm install
npm run dev        # 开发
npm run build      # 构建 → ../docs
npm run preview    # 本地预览构建产物
npm run optimize-images   # 根目录 scripts/ 下的源图优化（需 sips + cwebp）
```

## 素材来源与版权

- 原形象：长隆官方立绘（官网明星页 / CCTV 动漫专区），版权归长隆集团所有
- 再设计：本人以官方 IP 为对象完成的 AIGC 演绎再设计，仅用于求职投递用途展示
