import type { ConventionKey } from "@/i18n/code";

export const languages = {
	en: "English",
	zh: "中文",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const GITHUB_URL = "https://github.com/AsterCommunity/AsterForge";
export const WWW_URL = "https://www.astercosm.com";
export const DOCS_URL = "https://forge.docs.astercosm.com";
export const DRIVE_URL = "https://github.com/AsterCommunity/AsterDrive";
export const YGGDRASIL_URL = "https://github.com/AsterCommunity/AsterYggdrasil";

/** 站内语言切换目标路径 */
export function localizedPath(lang: Lang): string {
	return lang === defaultLang ? "/" : `/${lang}/`;
}

/** 文档站链接：中文站为根，英文站在 /en/ 下 */
export function docsUrl(lang: Lang, path = ""): string {
	const base = lang === "zh" ? DOCS_URL : `${DOCS_URL}/en`;
	return path ? `${base}${path}` : `${base}/`;
}

/**
 * crate 目录，按 RFC 0001 的层分组。事实源：AsterForge master 的 Cargo.toml workspace
 * members（37 个）与各 crate `[package.metadata.aster-forge] layer`；层内顺序照
 * README「Crates」表（0.1.0-beta.1 README 刷新，2026-12 快照）。aster_forge_test 的
 * layer 是 "test"（不属于任何层，只作 dev-dependency），按 README 与 L3 放在同一组。
 * `guide: false` 的 crate 在文档站没有接入指南页，链接退回 docs.rs（与 README 一致）。
 * 注意：文档站 docs/src/lib/crates.ts 把 logging 归在 L1「遥测」，与 Cargo metadata
 * （L0）不一致；本站以 Cargo metadata 为准。
 */
const crate = (name: string, guide = true) => ({ name, guide });

export const crateLayers = {
	l0: [
		crate("aster_forge_db"),
		crate("aster_forge_db_migration"),
		crate("aster_forge_logging"),
		crate("aster_forge_tls"),
		crate("aster_forge_http"),
		crate("aster_forge_redis"),
		crate("aster_forge_crypto"),
		crate("aster_forge_utils"),
		crate("aster_forge_api"),
		crate("aster_forge_api_docs_macros"),
		crate("aster_forge_macros"),
		crate("aster_forge_validation"),
		crate("aster_forge_xml"),
		crate("aster_forge_process"),
		crate("aster_forge_panic"),
		crate("aster_forge_alloc"),
		crate("aster_forge_storage_core"),
		crate("aster_forge_file_classification"),
		crate("aster_forge_cloud_files_core"),
	],
	l1: [
		crate("aster_forge_runtime"),
		crate("aster_forge_tasks"),
		crate("aster_forge_config"),
		crate("aster_forge_config_macros", false),
		crate("aster_forge_cache"),
		crate("aster_forge_events"),
		crate("aster_forge_metrics"),
		crate("aster_forge_observability"),
		crate("aster_forge_cloud_files_windows"),
		crate("aster_forge_cloud_files_linux"),
		crate("aster_forge_cloud_files_macos_bridge"),
	],
	l2: [
		crate("aster_forge_auth"),
		crate("aster_forge_external_auth"),
		crate("aster_forge_mail"),
		crate("aster_forge_audit"),
		crate("aster_forge_webdav"),
	],
	l3: [crate("aster_forge_middleware"), crate("aster_forge_test")],
} as const;

export type LayerKey = keyof typeof crateLayers;

/** 「约定」一节的一张卡片；key 对应 code.ts 的 conventionSamples（那一行原生物料） */
interface ConventionItem {
	key: ConventionKey;
	title: string;
	body: string;
	/** 卡片角标：事实源的 RFC 编号、规则名或 crate 名 */
	source: string;
}

const conventionItems = (items: ConventionItem[]) => items;

const en = {
	meta: {
		title: "AsterForge — The runtime your service plugs into",
		description:
			"AsterForge is AsterCommunity's shared Rust service kernel: product-neutral crates for storage, auth, mail, background tasks, runtime lifecycle and transport, so each Aster service keeps only its own rules.",
	},
	nav: {
		crates: "Crates",
		conventions: "Conventions",
		boundary: "Ownership",
		start: "Get started",
		github: "GitHub",
	},
	a11y: {
		toggleTheme: "Toggle color theme",
		toggleLang: "切换到中文",
		skipToContent: "Skip to content",
	},
	hero: {
		kicker: "Shared foundation for Aster services",
		title: "The runtime your service plugs into.",
		subtitle:
			"Every service needs the same hard parts: consistent data, sign-in, mail that actually goes out, background jobs, and a clean start and stop. AsterForge builds them once, instead of each product keeping its own copy. Your product keeps its own rules.",
		primaryCta: "Read the guide",
		secondaryCta: "Browse crates",
		note: "Used by AsterDrive, AsterYggdrasil and other Aster services",
	},
	code: {
		label: "Your service entrypoint",
		caption:
			"Register what you need, then run. Startup order, health checks and graceful shutdown are handled for you.",
	},
	crates: {
		kicker: "What is in the box",
		title: "Thirty-seven crates in four layers.",
		body: "Every crate is product-neutral and declares its layer. A crate depends only on the layers below it, and CI checks that from Cargo metadata. Take the ones your service needs.",
		layers: {
			l0: {
				title: "L0 · Primitives",
				body: "Building blocks that know no other Forge infrastructure. db and db_migration provide mechanisms and own no tables.",
			},
			l1: {
				title: "L1 · Infrastructure",
				body: "Runtime mechanisms products register as components. runtime, tasks and config own their tables.",
			},
			l2: {
				title: "L2 · Domains",
				body: "Domain crates that own their tables. Products use them through intent APIs.",
			},
			l3: {
				title: "L3 · Compositions and test support",
				body: "HTTP middleware built on the layers below. aster_forge_test is outside the layers, for dev-dependencies only.",
			},
		},
		docsCta: "Crate overview",
	},
	conventions: {
		kicker: "Conventions",
		title: "Every crate follows the same rules.",
		body: "This release cycle turned many shared rules into checks: break one and the compiler or CI fails, so nobody has to catch it in review.",
		items: conventionItems([
			{
				key: "layers",
				title: "Dependencies only point down",
				body: "Each crate declares a layer from L0 to L3 in its manifest. Dependencies go only to lower layers, and CI fails an edge that points up.",
				source: "RFC 0001",
			},
			{
				key: "errors",
				title: "Errors that don't leak",
				body: "Errors are types with fixed text, and that text never includes input values or driver output. Raw driver errors sit inside redacting wrappers, and each crate has one classifier. The detail an operator needs is printed only at startup, never shown to users.",
				source: "Error types R1–R8",
			},
			{
				key: "logging",
				title: "Logs that stay readable in an outage",
				body: "One logging facade with console, file and log outputs. INFO stays quiet. A failure that can repeat warns once and logs when it recovers. The macros enforce shared field names and reject secret ones at compile time. Error text that Forge doesn't control is escaped before it is logged.",
				source: "aster_forge_logging",
			},
			{
				key: "tls",
				title: "One crypto provider, chosen once",
				body: "Your product chooses TLS once, on the crates that own it. Every rustls user in the build shares one crypto provider: aws-lc-rs, the one AsterCommunity products use. A second provider fails to compile.",
				source: "RFC 0003 · aster_forge_tls",
			},
			{
				key: "tests",
				title: "Test plans live in the manifest",
				body: "Each crate declares its test sets in its own Cargo.toml: features, operating systems and database services. One script builds the CI matrix from them. A feature-gated test that no set covers fails CI.",
				source: "RFC 0002",
			},
			{
				key: "startup",
				title: "It won't start in a broken state",
				body: "Invalid configuration, a weak master key or a schema that doesn't match stops startup with an error that says what to fix. Stores are built only from a verified schema.",
				source: "ForgeReady",
			},
			{
				key: "protocols",
				title: "Protocols that follow the spec",
				body: "The WebDAV engine follows RFC 4918, RFC 3253 and RFC 9110. The XML parser rejects documents that XML 1.0 and Namespaces in XML forbid.",
				source: "aster_forge_webdav · aster_forge_xml",
			},
			{
				key: "instances",
				title: "Ready for more than one instance",
				body: "Atomic GCRA rate-limit buckets on the shared cache, events across processes, and scheduled task claims and runtime leases with fencing.",
				source: "cache · events · tasks · runtime",
			},
		]),
		cta: "Read the RFCs",
	},
	boundary: {
		kicker: "The boundary",
		title: "Forge owns the mechanics. Your product owns the meaning.",
		body: "Forge holds mechanisms, not product semantics. Permissions, user-facing API behavior, product entities, task payloads, audit actions and business repositories stay in your repository.",
		ours: {
			title: "Forge owns",
			items: [
				"Runtime lifecycle: startup phases, health reports, signal handling and dependency-ordered shutdown",
				"Write transactions that lock what they read, and stores built only from a verified schema",
				"Forge's own tables and migrations, recorded in their own history and run before yours",
				"Sessions, password hashing, login backoff, MFA and one-time verification tokens",
				"A mail outbox that commits with your write, and audit writes, queries and retention",
				"Background tasks, retries, scheduled task claims and runtime leases",
				"Cache, rate limiting, HTTP middleware, outbound HTTP and TLS selection",
			],
		},
		yours: {
			title: "Your product owns",
			items: [
				"Permissions, roles, and access decisions",
				"User-facing API semantics and error messages",
				"Product entities and business repositories",
				"Its own migrations, which run after Forge's",
				"Task payloads, results, and scheduling policy",
				"Audit action enums and what they detail",
				"Presentation rules and product-specific formats",
			],
		},
		cta: "Read the integration principles",
	},
	start: {
		kicker: "Start here",
		title: "One command to a running service.",
		body: "The bundled Actix service template wires the runtime, database, migrations, background tasks, mail outbox and audit components, with a frontend panel and CI. Your own migrations get their own crate.",
		step1: "Generate the project",
		step2: "Or add crates to an existing service",
		step2Body:
			"Your product chooses database backends and TLS once, on the crates that own them. No other Forge crate chooses a backend.",
		step3: "Run migrations, then build stores",
		step3Body:
			"Forge's migrations run before yours, in their own history, and every Forge table is checked. A store whose migrations weren't added fails at startup and names them.",
		docsCta: "New project integration guide",
		apiCta: "Crate overview",
	},
	reference: {
		kicker: "Proof, not promises",
		title: "Already running inside real products.",
		body: "AsterDrive and AsterYggdrasil are reference integrations. Read their code to see exactly where shared infrastructure stops and product behavior begins.",
		items: [
			{
				name: "AsterDrive",
				body: "File management, storage backends, and service infrastructure at scale.",
				href: DRIVE_URL,
			},
			{
				name: "AsterYggdrasil",
				body: "A smaller service with deliberately narrow integration boundaries.",
				href: YGGDRASIL_URL,
			},
		],
		cta: "More reference projects",
	},
	cta: {
		title: "Give your next service a foundation.",
		body: "Everything is open source, documented, and MIT or Apache-2.0 licensed.",
		primary: "Read the guide",
		secondary: "AsterCosmos",
	},
	footer: {
		tagline: "Shared runtime foundation for Aster services.",
		copyright: "© 2026 AsterCosmos",
		license:
			"Code: Apache 2.0 · Content: CC-BY 4.0 · Brand: all rights reserved",
	},
};

export type Messages = typeof en;

const zh: Messages = {
	meta: {
		title: "AsterForge —— 你的服务接入的运行时底座",
		description:
			"AsterForge 是 AsterCommunity 共享的 Rust 服务内核：存储、认证、邮件、后台任务、运行时生命周期与传输，都做成与产品无关的 crate，每个 Aster 服务只留自己的规则",
	},
	nav: {
		crates: "模块",
		conventions: "约定",
		boundary: "边界",
		start: "开始接入",
		github: "GitHub",
	},
	a11y: {
		toggleTheme: "切换颜色主题",
		toggleLang: "Switch to English",
		skipToContent: "跳到正文",
	},
	hero: {
		kicker: "Aster 服务共享的底座",
		title: "你的服务接入的运行时底座",
		subtitle:
			"每个服务都绕不开同一批难写对的事：数据一致、用户登录、邮件真正发出去、后台任务，以及干净地启动和停止。AsterForge 把这些只做一份，产品不必各自重写。产品自己的规则，仍归产品自己",
		primaryCta: "阅读接入指南",
		secondaryCta: "浏览模块",
		note: "AsterDrive、AsterYggdrasil 等 Aster 服务正在使用",
	},
	code: {
		label: "你的服务入口",
		caption:
			"注册你需要的组件，然后启动。启动顺序、健康检查与优雅关闭都由底座处理",
	},
	crates: {
		kicker: "里面有什么",
		title: "三十七个 crate，分四层",
		body: "每个 crate 都与具体产品无关，并声明自己所在的层。crate 只依赖比自己低的层，CI 根据 Cargo metadata 检查。服务需要哪些，就接哪些",
		layers: {
			l0: {
				title: "L0 · 原语",
				body: "不依赖其他 Forge 基础设施的基础构件。db 和 db_migration 只提供机制，不拥有表",
			},
			l1: {
				title: "L1 · 基础设施",
				body: "产品以组件形式注册的运行时机制。runtime、tasks 和 config 拥有各自的表",
			},
			l2: {
				title: "L2 · 业务领域",
				body: "拥有自己表的领域 crate，产品通过意图 API 使用",
			},
			l3: {
				title: "L3 · 组合与测试支持",
				body: "建在下层之上的 HTTP 中间件。aster_forge_test 不属于任何层，只作 dev-dependency",
			},
		},
		docsCta: "crate 总览",
	},
	conventions: {
		kicker: "约定",
		title: "每个 crate 守同一套规矩",
		body: "这一轮把不少共享规矩写成了检查：违反了，编译或 CI 直接失败，不用指望 review 时有人记得",
		items: conventionItems([
			{
				key: "layers",
				title: "依赖只往下走",
				body: "每个 crate 在 manifest 里声明自己属于 L0 到 L3 的哪一层。依赖只能指向更低的层，往上指的边会让 CI 失败",
				source: "RFC 0001",
			},
			{
				key: "errors",
				title: "错误不泄露",
				body: "错误用类型表达，不用消息字符串；错误文本里从不含输入值或驱动输出。原始驱动错误包在脱敏类型里，每个 crate 只有一个分类器。运维需要的细节只在启动时打印，不会展示给用户",
				source: "Error types R1–R8",
			},
			{
				key: "logging",
				title: "出故障时，日志依然好读",
				body: "一个日志门面，可选 console、file、log 三种输出。INFO 保持安静；会反复出现的故障只告警一次，恢复时再记一条。宏强制使用共享字段名，用了敏感字段名会直接编译失败；不由 Forge 控制的错误文本会先转义再写入",
				source: "aster_forge_logging",
			},
			{
				key: "tls",
				title: "一个加密 provider，只选一次",
				body: "TLS 由产品在拥有它的 crate 上选一次。同一次构建里用到 rustls 的地方共用一个加密 provider：aws-lc-rs，AsterCommunity 的产品都用它。引入第二个会编译失败",
				source: "RFC 0003 · aster_forge_tls",
			},
			{
				key: "tests",
				title: "测试计划写在 manifest 里",
				body: "每个 crate 在自己的 Cargo.toml 里声明测试集：feature、操作系统、数据库服务。一个脚本据此生成 CI 矩阵；没有任何测试集覆盖的 feature 门控测试会让 CI 失败",
				source: "RFC 0002",
			},
			{
				key: "startup",
				title: "状态不对就不启动",
				body: "配置无效、主密钥太弱、schema 对不上，服务都会拒绝启动，错误信息会说明该怎么修。store 只能从校验过的 schema 构造",
				source: "ForgeReady",
			},
			{
				key: "protocols",
				title: "协议按规范来",
				body: "WebDAV 引擎遵循 RFC 4918、RFC 3253 与 RFC 9110；XML 解析器拒绝 XML 1.0 与 Namespaces in XML 禁止的文档",
				source: "aster_forge_webdav · aster_forge_xml",
			},
			{
				key: "instances",
				title: "为多实例准备好了",
				body: "共享缓存上的原子 GCRA 限流桶、跨进程事件，以及带 fencing 的定时任务认领与运行时租约",
				source: "cache · events · tasks · runtime",
			},
		]),
		cta: "阅读 RFC",
	},
	boundary: {
		kicker: "边界",
		title: "机制归底座，意义归产品",
		body: "Forge 只管机制，不管产品语义。权限、对外的 API 行为、产品实体、任务载荷、审计动作与业务仓储，都留在你的仓库里",
		ours: {
			title: "Forge 负责",
			items: [
				"运行时生命周期：启动阶段、健康上报、信号处理与按依赖顺序关闭",
				"写事务锁住它读过的数据；store 只从校验过的 schema 构造",
				"Forge 自己的表和 migration：记在独立的历史表里，先于你的 migration 运行",
				"会话、密码哈希、登录退避、MFA 与一次性验证令牌",
				"随业务写入一同提交的邮件发件箱，以及审计的写入、查询与保留",
				"后台任务、重试、定时任务认领与运行时租约",
				"缓存、限流、HTTP 中间件、出站 HTTP 与 TLS 选择",
			],
		},
		yours: {
			title: "你的产品负责",
			items: [
				"权限、角色与访问判定",
				"对外的 API 语义与错误信息",
				"产品实体与业务仓储",
				"自己的 migration，在 Forge 之后运行",
				"任务载荷、结果与调度策略",
				"审计动作枚举及其明细",
				"展示规则与产品特有格式",
			],
		},
		cta: "阅读接入原则",
	},
	start: {
		kicker: "从这里开始",
		title: "一条命令，得到一个能跑的服务",
		body: "内置的 Actix 服务模板已经接好运行时、数据库、migration、后台任务、邮件发件箱与审计组件，还带前端面板和 CI。你自己的 migration 放在单独的 crate 里",
		step1: "生成项目",
		step2: "或者给已有服务加上 crate",
		step2Body:
			"数据库后端和 TLS 由产品在拥有它们的 crate 上选一次，其他 Forge crate 一概不选",
		step3: "先跑 migration，再构造 store",
		step3Body:
			"Forge 的 migration 记在独立的历史表里，先于你的 migration 运行，之后逐张校验 Forge 表。漏加 migration 的 store 会在启动时失败，并指出缺了哪些",
		docsCta: "新项目接入指南",
		apiCta: "crate 总览",
	},
	reference: {
		kicker: "不是承诺，是证据",
		title: "已经在真实产品里跑着",
		body: "AsterDrive 与 AsterYggdrasil 是接入参考。读它们的代码，能看清共享基础设施在哪里停下、产品行为从哪里开始",
		items: [
			{
				name: "AsterDrive",
				body: "文件管理、存储后端与规模化运行的服务基础设施",
				href: DRIVE_URL,
			},
			{
				name: "AsterYggdrasil",
				body: "更小的服务，接入边界刻意收得更窄",
				href: YGGDRASIL_URL,
			},
		],
		cta: "更多参考项目",
	},
	cta: {
		title: "让下一个服务有地基",
		body: "全部开源、有文档，MIT 或 Apache-2.0 授权",
		primary: "阅读接入指南",
		secondary: "AsterCosmos",
	},
	footer: {
		tagline: "Aster 服务共享的运行时底座",
		copyright: "© 2026 AsterCosmos",
		license: "代码：Apache 2.0 · 内容：CC-BY 4.0 · 品牌：保留所有权利",
	},
};

const messages: Record<Lang, Messages> = { en, zh };

export function t(lang: Lang): Messages {
	return messages[lang];
}
