# Remotion · 立体书：约束越多，作品越能脱颖而出

用 Remotion（React）复刻纸艺立体书风格短片：OMNI 提示盒 → 与 Gemini 对话 → 彩纸叠提示词 → 海岸夜景立体书与时间轴折屏 → 平均水平对比收束。

## 规格

- 分辨率：1920×1080
- 帧率：30 fps
- 时长：1146 帧（约 38.2 秒）
- Composition id：`PopupBook`

## 安装

```bash
npm install
```

## 预览（Studio）

```bash
npm run dev
# 或
npx remotion studio
```

## 查看组合

```bash
npx remotion compositions
```

## 渲染成片

```bash
npm run render
# 或
npx remotion render PopupBook out/popup-book.mp4
```

自定义输出路径：

```bash
npx remotion render PopupBook ./out/my-video.mp4
```

## 目录结构

```
src/
  index.ts          # Remotion 入口
  Root.tsx          # 注册 Composition
  PopupBook.tsx     # 主时间轴
  components/       # 场景与可复用纸艺组件
```

## 说明

- 画面与字幕按参考关键帧用 SVG/CSS 纯组件还原，不依赖外链签名素材。
- 中文字体优先系统 `Noto Serif CJK SC` / `Noto Sans SC`，并回退到常见衬线/无衬线字体栈。
