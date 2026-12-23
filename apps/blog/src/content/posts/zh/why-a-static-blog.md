---

title: "为什么博客也是静态站"
description: "把 blog.astercosm.com 放进站点 monorepo 的理由：无运行时、内容走 PR、和门面共用一套设计 token"
publishedAt: 2026-12-24
tags: ["engineering"]
---

博客加入 `www.astercosm.com` monorepo，作为 `apps/blog` 单独构建，和另外几个站点一样是一个只托管静态资产的 Cloudflare Worker。没有服务器进程，没有数据库，也没有需要单独打补丁的运行时。

文章按语言放在 `src/content/posts/<lang>/<slug>.md`，由 Astro Content Collections 校验 frontmatter。发布就是一次普通的 PR：CI 跑 biome、`astro check` 和构建，合并到 `main` 后由部署矩阵推到 `blog.astercosm.com`。

```text
apps/blog/
  src/content/posts/
    en/<slug>.md
    zh/<slug>.md
```

双语路由沿用组织站点的口径：英文在 `/`，中文在 `/zh/`。中英文文章通过 `translationKey` 或同名 slug 配对；没有译文的文章不隐藏——两个语言列表都按写作语言展示并标出语言，切换语言时回到对应语言的列表，不会出现 404。

站点没有前端框架运行时，主题与语言切换是内联的原生脚本。设计 token 与 www 共用同一个包，避免两个站点各维护一份色板。
