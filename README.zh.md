<p align="center">
  <img src="apps/www/public/favicon.svg" alt="AsterCosmos" width="120" />
</p>

<p align="center">
  AsterCosmos 组织站点 —— 单仓维护，Cloudflare 托管。
</p>

<p align="center">
  <a href="https://www.astercosm.com/"><img alt="Website" src="https://img.shields.io/badge/site-www.astercosm.com-2563EB?style=for-the-badge"></a>
  <a href="https://drive.astercosm.com/"><img alt="AsterDrive" src="https://img.shields.io/badge/site-drive.astercosm.com-7C3AED?style=for-the-badge"></a>
  <a href="https://gate.astercosm.com/"><img alt="AsterGate" src="https://img.shields.io/badge/site-gate.astercosm.com-3B82F6?style=for-the-badge"></a>
  <a href="https://forge.astercosm.com/"><img alt="AsterForge" src="https://img.shields.io/badge/site-forge.astercosm.com-0F766E?style=for-the-badge"></a>
  <a href="https://acme.astercosm.com/"><img alt="AsterACME" src="https://img.shields.io/badge/site-acme.astercosm.com-16A34A?style=for-the-badge"></a>
  <a href="https://yggdrasil.astercosm.com/"><img alt="AsterYggdrasil" src="https://img.shields.io/badge/site-yggdrasil.astercosm.com-10B981?style=for-the-badge"></a>
  <a href="https://blog.astercosm.com/"><img alt="博客" src="https://img.shields.io/badge/site-blog.astercosm.com-334155?style=for-the-badge"></a>
  <a href="README.md"><img alt="English README" src="https://img.shields.io/badge/README-English-2563EB?style=for-the-badge"></a>
</p>

## 站点

| 站点                  | 目录             | 域名                                                       |
| --------------------- | ---------------- | ---------------------------------------------------------- |
| 组织门面              | `apps/www`       | [www.astercosm.com](https://www.astercosm.com)             |
| AsterDrive 产品落地页 | `apps/drive`     | [drive.astercosm.com](https://drive.astercosm.com)         |
| AsterGate 预告页      | `apps/gate`      | [gate.astercosm.com](https://gate.astercosm.com)           |
| AsterForge 落地页     | `apps/forge`     | [forge.astercosm.com](https://forge.astercosm.com)         |
| AsterACME 落地页      | `apps/acme`      | [acme.astercosm.com](https://acme.astercosm.com)           |
| AsterYggdrasil 落地页 | `apps/yggdrasil` | [yggdrasil.astercosm.com](https://yggdrasil.astercosm.com) |
| AsterCosmos 博客      | `apps/blog`      | [blog.astercosm.com](https://blog.astercosm.com)           |

`packages/tokens` 是 `apps/drive`、`apps/gate` 与 `apps/acme` 使用的 AsterDrive D9 设计 token。
`packages/tokens-www` 是 `apps/www` 与 `apps/blog` 共用的 AsterCosmos 组织站点设计 token。
`apps/forge` 用自己的 `src/styles/tokens.css` 承载 AsterForge 自有品牌色板。

这里是营销门面，不是产品仓库；产品代码在
[AsterDrive](https://github.com/AsterCommunity/AsterDrive)。工程与内容原则见
[AGENTS.md](AGENTS.md)。

## 开发

```bash
bun install
bun run dev            # 七站并行：www 4321 / drive 4322 / gate 4323 / forge 4324 / acme 4325 / yggdrasil 4326 / blog 4327
bun run dev:www        # 仅 www
bun run dev:drive      # 仅 drive
bun run dev:gate       # 仅 gate
bun run dev:forge      # 仅 forge
bun run dev:acme       # 仅 acme
bun run dev:yggdrasil  # 仅 yggdrasil
bun run dev:blog       # 仅 blog
bun run build          # 构建全部站点到 apps/*/dist
bun run check          # biome + 全部 app 的 astro check，全绿才算完
bun run capture:esap    # ESAP 实拍管线（需本机 ImageMagick）
bun run capture:scenes -- --binary /path/to/aster_drive   # drive 截图管线
```

要求：Bun 1.4+（与 `packageManager` 字段对齐，CI 按此安装）。

## License

Code: Apache-2.0（见 [LICENSE](LICENSE)）。站点内容 CC-BY 4.0；品牌标识保留所有权利。
