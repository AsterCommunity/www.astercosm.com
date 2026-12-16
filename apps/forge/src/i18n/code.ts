/**
 * 页面上的代码样例。
 *
 * 事实源（AsterForge master，0.1.0-beta.1 README 刷新后快照，2026-12）：
 * - entrypointLines：templates/aster-service-actix/src/runtime/assembly.rs 的 `run`，
 *   只省略了参数与模块路径（以 `...` 标出），组件名与注册顺序原样保留。
 * - generateLines / cargoTomlLines / migrationLines：README.md「Getting started」三段，原样照抄。
 * - conventionSamples：README、CHANGELOG [Unreleased] 与 AGENTS.md「Error types」里的原句。
 * 逐 token 手工标注而非运行高亮器：样例都很短，手写换来的是与品牌色板严格一致的配色，
 * 且不引入构建期高亮依赖。
 *
 * token 类型：key 关键字 / fn 函数 / type 类型 / str 字符串 / num 数字
 *              punct 标点 / plain 普通文本 / comment 注释
 */
export type TokenKind =
	| "key"
	| "fn"
	| "type"
	| "str"
	| "num"
	| "punct"
	| "plain"
	| "comment";

export interface Token {
	kind: TokenKind;
	text: string;
}

export interface CodeLine {
	tokens: Token[];
}

const t = (kind: TokenKind, text: string): Token => ({ kind, text });
const blank: CodeLine = { tokens: [] };

/** `.component(<name>(...))` 一行，`tail` 是行尾标点 */
const component = (name: string, tail: string): CodeLine => ({
	tokens: [
		t("punct", "    ."),
		t("fn", "component"),
		t("punct", "("),
		t("fn", name),
		t("punct", "("),
		t("punct", "..."),
		t("punct", tail),
	],
});

/** 入口示例：服务模板里注册组件、然后运行的那一段 */
export const entrypointLines: CodeLine[] = [
	{
		tokens: [
			t("type", "aster_forge_runtime"),
			t("punct", "::"),
			t("type", "AsterRuntime"),
			t("punct", "::"),
			t("fn", "builder"),
			t("punct", "()"),
		],
	},
	component("http_component", "))?"),
	component("background_tasks_component", "))"),
	component("mail_runtime_component", "))"),
	component("audit_runtime_component", "))"),
	component("database_component", "))"),
	{ tokens: [t("punct", "    ."), t("fn", "run"), t("punct", "()")] },
	{ tokens: [t("punct", "    ."), t("key", "await")] },
];

/** 生成新服务：README「Start from the service template」 */
export const generateLines: CodeLine[] = [
	{
		tokens: [
			t("fn", "cargo"),
			t("plain", " "),
			t("fn", "generate"),
			t("plain", " --git "),
			t("str", "https://github.com/AsterCommunity/AsterForge.git"),
			t("plain", " \\"),
		],
	},
	{
		tokens: [
			t("plain", "  "),
			t("str", "templates/aster-service-actix"),
			t("plain", " \\"),
		],
	},
	{ tokens: [t("plain", "  --no-workspace \\")] },
	{ tokens: [t("plain", "  --name "), t("str", "aster_product_service")] },
];

/** `name = { version = "...", <rest> }` 一行依赖；rest 已按 token 拆好 */
const dep = (name: string, version: string, rest: Token[]): CodeLine => ({
	tokens: [
		t("type", name),
		t("punct", " = { "),
		t("plain", "version"),
		t("punct", " = "),
		t("str", `"${version}"`),
		...rest,
		t("punct", " }"),
	],
});

const noDefaults: Token[] = [
	t("punct", ", "),
	t("plain", "default-features"),
	t("punct", " = "),
	t("key", "false"),
];

const features = (...names: string[]): Token[] => [
	t("punct", ", "),
	t("plain", "features"),
	t("punct", " = ["),
	...names.flatMap((name, i) => [
		...(i === 0 ? [] : [t("punct", ", ")]),
		t("str", `"${name}"`),
	]),
	t("punct", "]"),
];

const FORGE_VERSION = "0.1.0-beta.1";

/** 已有服务按需依赖：README「Add the crates」的 Cargo.toml 片段 */
export const cargoTomlLines: CodeLine[] = [
	{ tokens: [t("punct", "["), t("key", "dependencies"), t("punct", "]")] },
	{
		tokens: [
			t(
				"comment",
				"# Backends and database TLS, selected once, on the migration crate.",
			),
		],
	},
	dep("aster_forge_db_migration", FORGE_VERSION, [
		...noDefaults,
		...features("sqlite", "postgres", "rustls-aws-lc-rs"),
	]),
	{
		tokens: [
			t(
				"comment",
				"# No features here: a backend enabled only on aster_forge_db fails the build.",
			),
		],
	},
	dep("aster_forge_db", FORGE_VERSION, noDefaults),
	dep("aster_forge_runtime", FORGE_VERSION, features("migrations")),
	dep("aster_forge_audit", FORGE_VERSION, features("migrations")),
	{
		tokens: [
			t("type", "aster_forge_logging"),
			t("punct", " = "),
			t("str", `"${FORGE_VERSION}"`),
		],
	},
	{
		tokens: [
			t("comment", "# The product's own Migrator; no driver or TLS features."),
		],
	},
	dep("sea-orm-migration", "2.0.4", [
		...noDefaults,
		...features("runtime-tokio"),
	]),
];

/** 先迁移、校验 schema，再从校验结果构造 store：README「Run migrations and build stores」 */
export const migrationLines: CodeLine[] = [
	{
		tokens: [
			t("key", "use"),
			t("plain", " "),
			t("type", "aster_forge_audit"),
			t("punct", "::"),
			t("type", "AuditLogStore"),
			t("punct", ";"),
		],
	},
	{
		tokens: [
			t("key", "use"),
			t("plain", " "),
			t("type", "aster_forge_db"),
			t("punct", "::{"),
			t("type", "Database"),
			t("punct", ", "),
			t("type", "ForgeStore"),
			t("punct", "};"),
		],
	},
	{
		tokens: [
			t("key", "use"),
			t("plain", " "),
			t("type", "aster_forge_db_migration"),
			t("punct", "::{"),
			t("type", "ForgeMigrations"),
			t("punct", ", "),
			t("type", "MigrationLockOptions"),
			t("punct", ", "),
			t("fn", "run_product_migrations"),
			t("punct", "};"),
		],
	},
	blank,
	{
		tokens: [
			t("key", "let"),
			t("plain", " db "),
			t("punct", "= "),
			t("type", "Database"),
			t("punct", "::"),
			t("fn", "connect"),
			t("punct", "(&"),
			t("plain", "config.database"),
			t("punct", ")."),
			t("fn", "open"),
			t("punct", "()."),
			t("key", "await"),
			t("punct", "?;"),
		],
	},
	blank,
	{
		tokens: [
			t("key", "let"),
			t("plain", " forge "),
			t("punct", "= "),
			t("type", "ForgeMigrations"),
			t("punct", "::"),
			t("fn", "new"),
			t("punct", "()"),
		],
	},
	{
		tokens: [
			t("punct", "    ."),
			t("fn", "extend"),
			t("punct", "("),
			t("type", "aster_forge_runtime"),
			t("punct", "::"),
			t("fn", "migrations"),
			t("punct", "())"),
		],
	},
	{
		tokens: [
			t("punct", "    ."),
			t("fn", "extend"),
			t("punct", "("),
			t("type", "aster_forge_audit"),
			t("punct", "::"),
			t("fn", "migrations"),
			t("punct", "());"),
		],
	},
	blank,
	{
		tokens: [
			t("key", "let"),
			t("plain", " ready "),
			t("punct", "= "),
			t("fn", "run_product_migrations"),
			t("punct", "::<"),
			t("type", "Migrator"),
			t("punct", ">("),
		],
	},
	{
		tokens: [
			t("plain", "    db"),
			t("punct", "."),
			t("fn", "writer"),
			t("punct", "(),"),
		],
	},
	{ tokens: [t("plain", "    forge"), t("punct", ",")] },
	{
		tokens: [
			t("punct", "    &"),
			t("type", "MigrationLockOptions"),
			t("punct", "::"),
			t("fn", "new"),
			t("punct", "("),
			t("str", '"my_product:database_migrations"'),
			t("punct", "),"),
		],
	},
	{ tokens: [t("punct", ")")] },
	{ tokens: [t("punct", "."), t("key", "await"), t("punct", "?;")] },
	blank,
	{
		tokens: [
			t("key", "let"),
			t("plain", " audit "),
			t("punct", "= "),
			t("type", "AuditLogStore"),
			t("punct", "::"),
			t("fn", "connect"),
			t("punct", "(&"),
			t("plain", "ready"),
			t("punct", ")?;"),
		],
	},
];

/**
 * 「约定」一节每张卡片下的一行原生物料，键与 ui.ts 的 conventions.items[].key 对应。
 * - layers：crate 的 [package.metadata.aster-forge]（如 aster_forge_audit/Cargo.toml）
 * - errors：CHANGELOG #305 条目给出的 DriverError Display 原文
 * - logging：AGENTS.md「Error types」R6 的示例
 * - tls：README Cargo.toml 片段里的 TLS feature
 * - tests：RFC 0002 的 manifest 表头
 * - startup：README「Run migrations and build stores」末行
 * - protocols：CHANGELOG #338 新增的 XmlSyntaxProblem 变体
 * - instances：CHANGELOG「Atomic GCRA limits」条目里的启动检查
 */
export const conventionSamples = {
	layers: [t("plain", "layer"), t("punct", " = "), t("str", '"L2"')],
	errors: [
		t(
			"plain",
			"database operation failed (database error, mysql error 1062, unique constraint)",
		),
	],
	logging: [
		t("fn", "warn!"),
		t("punct", "("),
		t("plain", "error"),
		t("punct", " = &"),
		t("plain", "error"),
		t("key", " as "),
		t("punct", "&"),
		t("key", "dyn "),
		t("type", "std::error::Error"),
		t("punct", ", "),
		t("str", '"lease renewal failed"'),
		t("punct", ");"),
	],
	tls: [
		t("plain", "features"),
		t("punct", " = ["),
		t("str", '"rustls-aws-lc-rs"'),
		t("punct", "]"),
	],
	tests: [
		t("punct", "[["),
		t("key", "package.metadata.aster-forge.test"),
		t("punct", "]]"),
	],
	startup: [
		t("key", "let"),
		t("plain", " audit "),
		t("punct", "= "),
		t("type", "AuditLogStore"),
		t("punct", "::"),
		t("fn", "connect"),
		t("punct", "(&"),
		t("plain", "ready"),
		t("punct", ")?;"),
	],
	protocols: [
		t("type", "XmlSyntaxProblem"),
		t("punct", "::"),
		t("type", "DuplicateAttribute"),
	],
	instances: [
		t("type", "GcraLimiter"),
		t("punct", "::"),
		t("fn", "new"),
		t("punct", "("),
		t("plain", "cache, redis_eviction"),
		t("punct", ")."),
		t("key", "await"),
		t("punct", "?"),
	],
} satisfies Record<string, Token[]>;

export type ConventionKey = keyof typeof conventionSamples;
