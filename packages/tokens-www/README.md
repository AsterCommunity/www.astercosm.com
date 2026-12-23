# @astercosm/tokens-www

AsterCosmos 组织站点（`apps/www`、`apps/blog`）共用的设计 token 分发包。

## 事实源与同步约定

- 骨架：AsterDrive `frontend-panel/src/index.css` 的 D9 无框化设计体系，经
  AsterDriveLanding `packages/tokens/base.css` 裁剪同步；`surface-1/2/3` 是三级明度台阶
- accent：WeAreESAP 的 ESAP 三色（黄/粉/蓝，品牌色精确值）；`primary` 取蓝族深档
- 色值不发明；两侧源变更时**手工同步**本文件，并在 commit message 注明对应 revision

本包原为 `apps/www/src/styles/tokens.css`，博客站加入后提为共享包，避免两份复制漂移。

## 使用

```css
@import "@astercosm/tokens-www/css";
```

消费者负责把变量映射进 Tailwind 4 的 `@theme`。
