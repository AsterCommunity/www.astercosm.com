export const languages = {
	en: "English",
	zh: "中文",
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const GITHUB_ORG_URL = "https://github.com/AsterCommunity";
export const SOURCE_URL = "https://github.com/AsterCommunity/www.astercosm.com";
export const DRIVE_URL = "https://drive.astercosm.com";
export const DRIVE_DOCS_URL = "https://drive.docs.astercosm.com";
export const DRIVE_GITHUB_URL = "https://github.com/AsterCommunity/AsterDrive";
export const DRIVE_QUICK_TRIAL_URL = `${DRIVE_DOCS_URL}/start/quick-trial/`;
export const ESAP_URL = "https://weare.esaps.net";
export const ESAP_STORY_URL = "https://story.esaps.net";
export const PULSE_URL = "https://github.com/AsterCommunity/AsterPulse";
export const YGGDRASIL_URL = "https://github.com/AsterCommunity/AsterYggdrasil";
export const YGGDRASIL_SITE_URL = "https://yggdrasil.astercosm.com";
export const ASTERGIT_URL = "https://github.com/AsterCommunity/AsterGit";
export const ASTERGATE_URL = "https://github.com/AsterCommunity/AsterGate";
export const GATE_URL = "https://gate.astercosm.com";
export const ASTERACME_URL = "https://github.com/AsterCommunity/AsterACME";
export const ACME_URL = "https://acme.astercosm.com";
export const FORGE_URL = "https://forge.astercosm.com";
export const SECURITY_SITE_URL = "https://security.astercosm.com";
export const BLOG_SITE_URL = "https://blog.astercosm.com";
export const SECURITY_PROJECTION_URL =
	"https://github.com/AsterCommunity/security-advisories";
export const FORGE_DOCS_URL = "https://forge.docs.astercosm.com";

/** 站内语言切换目标路径（根页） */
export function localizedPath(lang: Lang): string {
	return lang === defaultLang ? "/" : `/${lang}/`;
}

/** 站内子页路径，如 pagePath("zh", "projects") → "/zh/projects/" */
export function pagePath(lang: Lang, page: PageId): string {
	const prefix = lang === defaultLang ? "" : `/${lang}`;
	return `${prefix}/${page}/`;
}

/** 页面标识："home" 为根页，其余为同名子页 */
export type PageId = "home" | "projects" | "philosophy" | "archive";

/** 某页面在指定语言下的路径 */
export function navPath(lang: Lang, page: PageId): string {
	return page === "home" ? localizedPath(lang) : pagePath(lang, page);
}

const en = {
	meta: {
		title: "AsterCosmos — The engineering home of Aster projects",
		description:
			"AsterCosmos is the public engineering node of the Aster project: systems, infrastructure, and archives, built to be operated.",
	},
	nav: {
		home: "Home",
		projects: "Projects",
		philosophy: "Philosophy",
		archive: "Archive",
		esap: "ESAP",
		github: "GitHub",
	},
	a11y: {
		toggleTheme: "Toggle color theme",
		toggleLang: "切换到中文",
		skipToContent: "Skip to content",
		brandHome: "AsterCosmos home",
		menu: "Navigation menu",
	},
	home: {
		hero: {
			title: "Built to be operated.",
			subtitle:
				"AsterCosmos is the engineering home of Aster projects — {projects} open source projects, {sites} with live sites, and a shared foundation for a growing ecosystem.",
			primaryCta: "Open live demo",
			secondaryCta: "View on GitHub",
			stats: [
				{ value: "{projects}", label: "Projects" },
				{ value: "{sites}", label: "Live sites" },
				{ value: "{foundations}", label: "Foundations" },
				{ value: "ESAP", label: "Peer organization" },
			] as { value: string; label: string }[],
		},
		featured: {
			kicker: "Featured product",
			title: "AsterDrive",
			tagline: "Your files. Your server.",
			body: "A self-hosted file infrastructure with a simple quick trial.",
			terminalLabel: "Quick trial",
			alt: "AsterDrive web panel screenshot",
			cta: "Try it in 5 minutes",
			repoCta: "Repository",
			alsoRunning: {
				label: "Also running",
				items: [
					{ name: "AsterYggdrasil", href: YGGDRASIL_SITE_URL },
					{ name: "AsterACME", href: ACME_URL },
					{ name: "AsterForge", href: FORGE_URL },
				] as { name: string; href: string }[],
				allCta: "All projects",
			},
		},
		projects: {
			kicker: "Our projects",
			title: "A growing ecosystem of open source projects.",
			body: "Self-hosted systems, and the shared foundations they build on.",
			cta: "Explore all projects",
			tabs: { systems: "Systems", foundations: "Foundations" },
			siteLabel: "Live site",
			repoLabel: "Repository",
		},
		foundation: {
			kicker: "Foundation",
			title: "AsterForge",
			body: "A runtime kernel with 37 crates, powering AsterDrive, AsterYggdrasil and more.",
			cta: "Learn more",
			layersLabel: "Four layers, one direction",
			layers: [
				{ code: "L3", name: "Compositions and test support" },
				{ code: "L2", name: "Domains" },
				{ code: "L1", name: "Infrastructure" },
				{ code: "L0", name: "Primitives" },
			] as { code: string; name: string }[],
			how: {
				kicker: "How we build",
				cta: "Read the philosophy",
			},
		},
		banner: {
			title: "Built in the open.",
			license: "Code: Apache-2.0 · Content: CC-BY 4.0",
			cta: "Browse the organization on GitHub",
		},
		relation: {
			kicker: "Our relationship",
			title: "AsterCosmos and ESAP, beside, not underneath.",
			body: "Two organizations, one community.",
			cta: "Learn more",
			cardCta: "Visit",
			cards: [
				{
					name: "AsterCosmos",
					body: "The engineering home of Aster projects.",
					href: "",
					external: false,
				},
				{
					name: "The ESAP Project",
					body: "The creative home of our community.",
					href: ESAP_URL,
					external: true,
				},
			] as { name: string; body: string; href: string; external: boolean }[],
		},
		cta: {
			title: "Start with AsterDrive.",
			body: "A five-minute quick trial, and a growing ecosystem.",
			primary: "Try AsterDrive",
			secondary: "Explore projects",
		},
	},
	projects: {
		meta: {
			title: "Projects — AsterCosmos",
			description:
				"The public systems and engineering foundations of AsterCosmos: self-hosted products, shared runtimes, and the tooling that keeps them maintained.",
		},
		kicker: "Projects",
		title: "Everything here is meant to stay running.",
		description:
			"The AsterCommunity repositories with a public story. The full list lives on GitHub.",
		groups: [
			{
				heading: "Systems",
				note: "Self-hosted products with running deployments.",
				items: [
					{
						name: "AsterDrive",
						tagline:
							"Self-hosted file infrastructure for small teams: reliable uploads, storage policies, S3/remote-node backends, WebDAV/WOPI, and ops tooling.",
						href: DRIVE_GITHUB_URL,
						site: DRIVE_URL,
						tech: "Rust",
					},
					{
						name: "AsterACME",
						tagline:
							"Rust ACME client and CLI: the full certificate lifecycle — issue, renew, deploy, revoke — against real CAs today.",
						href: ASTERACME_URL,
						site: ACME_URL,
						tech: "Rust",
					},
					{
						name: "AsterYggdrasil",
						tagline:
							"Self-hosted Minecraft skin site and Yggdrasil/authlib-injector authentication server.",
						href: "https://github.com/AsterCommunity/AsterYggdrasil",
						site: YGGDRASIL_SITE_URL,
						tech: "Rust",
					},
					{
						name: "AsterGate",
						tagline:
							"Self-hosted identity and authorization platform: accounts, organizations, and OAuth/OIDC for the services you run. In active development.",
						href: ASTERGATE_URL,
						site: GATE_URL,
						tech: "Rust",
					},
					{
						name: "AsterPulse",
						tagline: "A distributed uptime monitoring system.",
						href: "https://github.com/AsterCommunity/AsterPulse",
						tech: "Rust",
					},
					{
						name: "AsterGit",
						tagline:
							"A lightweight self-hosted software development forge built in Rust.",
						href: "https://github.com/AsterCommunity/AsterGit",
						tech: "Rust",
					},
					{
						name: "AsterMail",
						tagline: "Sovereign, self-hosted mail system.",
						href: "https://github.com/AsterCommunity/AsterMail",
						tech: "—",
					},
				],
			},
			{
				heading: "Foundations",
				note: "Shared engineering bases that products build on.",
				items: [
					{
						name: "AsterForge",
						tagline:
							"Shared Rust runtime foundation and infrastructure kernel for Aster services.",
						href: "https://github.com/AsterCommunity/AsterForge",
						site: FORGE_URL,
						tech: "Rust",
					},
					{
						name: "aster-automation",
						tagline:
							"Deterministic GitHub PR and CI lifecycle automation for AsterCommunity repositories.",
						href: "https://github.com/AsterCommunity/aster-automation",
						tech: "JavaScript",
					},
				],
			},
			{
				heading: "Sites",
				note: "The public face of the organization.",
				items: [
					{
						name: "www.astercosm.com",
						tagline: "This site — the AsterCosmos front door.",
						href: SOURCE_URL,
						tech: "Astro",
					},
					{
						name: "blog.astercosm.com",
						tagline:
							"Notes on building and operating Aster projects: engineering decisions, release updates, and the systems we keep running.",
						href: SOURCE_URL,
						site: BLOG_SITE_URL,
						tech: "Astro",
					},
					{
						name: "security.astercosm.com",
						tagline:
							"Published security advisories for AsterCommunity projects, with OSV and CSAF records.",
						href: SECURITY_PROJECTION_URL,
						site: SECURITY_SITE_URL,
						tech: "Astro",
					},
				],
			},
		],
		fullListCta: "Full repository list on GitHub",
		involve:
			"Want to help? Start with a repository's README — issues and discussions are open.",
	},
	philosophy: {
		meta: {
			title: "Philosophy — AsterCosmos",
			description:
				"How AsterCosmos builds: products are running systems, the path from code to maintenance stays visible, and projects begin with the parts that keep them alive.",
		},
		kicker: "Philosophy",
		title: "How AsterCosmos builds.",
		intro:
			"The constraints every AsterCosmos project has to satisfy before it is called done.",
		systems: {
			title: "Products are treated as running systems, not demos.",
			description:
				"AsterCosmos maintains the things that need to stay alive: self-hosted services, engineering foundations, management panels, and the infrastructure that lets them be deployed, observed, and modified again.",
			points: [
				"Self-hosted product systems",
				"Developer-facing foundations",
				"Small-team operational surfaces",
			],
		},
		infrastructure: {
			title: "The path from code to maintenance stays visible.",
			description:
				"Code, services, docs, deployment, and ownership live in one place, instead of scattered across personal repositories.",
			points: [
				{
					title: "Runtime and deployment defaults",
					body: "Every project documents how to run it: configuration boundaries, deployment targets, and the commands that get it there.",
				},
				{
					title: "Identity, storage, monitoring, automation",
					body: "The organization owns the shared operational work, so no project reinvents it.",
				},
				{
					title: "Maintainable boundaries between projects",
					body: "Projects stay independent to deploy and modify, without drifting into private sprawl.",
				},
			],
		},
		principles: {
			title: "How we work.",
			description:
				"Projects start with the parts that keep them alive: deployment, ownership, configuration, documentation, and the way back into maintenance.",
			items: [
				{
					title: "Build for deployment",
					body: "Every project has a clear way to run, a configuration boundary, and a deployment path.",
				},
				{
					title: "Keep ownership visible",
					body: "Projects, permissions, and maintainers are easy to find.",
				},
				{
					title: "Document the running system",
					body: "Docs are written for the first install and for the person who comes back six months later to fix something.",
				},
			],
		},
		practice: {
			title: "Already true.",
			items: [
				{
					principle: "Build for deployment",
					evidence:
						"AsterDrive ships a five-minute quick trial and a documented path from a single container to production.",
					cta: "Quick trial docs",
					href: `${DRIVE_DOCS_URL}/start/quick-trial/`,
				},
				{
					principle: "Document the running system",
					evidence:
						"AsterDrive's landing screenshots are captured from a real running instance by an automated pipeline, so the docs and the UI don't drift apart.",
					cta: "See the pipeline",
					href: SOURCE_URL,
				},
				{
					principle: "Keep ownership visible",
					evidence:
						"Every public project sits on one index page, with its repository and live site side by side — this site included.",
					cta: "The projects index",
					href: "",
					page: "projects",
				},
			] as {
				principle: string;
				evidence: string;
				cta: string;
				href: string;
				page?: PageId;
			}[],
		},
	},
	archive: {
		meta: {
			title: "Archive — AsterCosmos",
			description:
				"ESAP remains beside AsterCosmos, not underneath it: shared membership, separate public identities, archives and systems that cross-reference each other.",
		},
		kicker: "Archive",
		title: "ESAP remains beside AsterCosmos, not underneath it.",
		description:
			"ESAP keeps characters, timelines, worldbuilding, and creative archives. AsterCosmos keeps engineering projects, running systems, and technical entry points. They share membership while preserving separate public identities.",
		pillars: [
			{
				heading: "The ESAP Project",
				subheading: "Creative archive",
				body: "Characters, timelines, worldbuilding.",
				cta: "Visit WeAreESAP",
				href: ESAP_URL,
			},
			{
				heading: "AsterCosmos",
				subheading: "Engineering entry",
				body: "Projects, running systems, technical entries.",
				cta: "Browse GitHub",
				href: GITHUB_ORG_URL,
			},
		],
		points: [
			"Shared membership and trust boundary",
			"Separate public identities",
			"Archives and systems cross-reference each other",
		],
		esapSites: {
			kicker: "ESAP sites",
			items: [
				{
					name: "weare.esaps.net",
					body: "The character archive and main site of The ESAP Project.",
					href: ESAP_URL,
				},
				{
					name: "story.esaps.net",
					body: "Long-form stories from the ESAP universe.",
					href: ESAP_STORY_URL,
				},
			],
		},
		look: {
			kicker: "A look inside",
			caption: "The character archive, live.",
			alt: "WeAreESAP homepage screenshot",
			cta: "Visit WeAreESAP",
		},
	},
	footer: {
		tagline: "AsterCosmos public node. Built for the Aster project.",
		columns: {
			site: "Site",
			community: "Community",
			esap: "ESAP",
		},
		links: {
			home: "Home",
			philosophy: "Philosophy",
			archive: "Archive",
			security: "Security advisories",
			source: "Site source",
			github: "GitHub",
			characterArchive: "Character archive",
			stories: "Stories",
		},
		copyright: "© 2026 AsterCosmos",
		license:
			"Code: Apache 2.0 · Content: CC-BY 4.0 · Brand: all rights reserved",
		badge: "ESAP peer organization",
	},
};

export type Messages = typeof en;

const zh: Messages = {
	meta: {
		title: "AsterCosmos — Aster 项目的工程入口",
		description:
			"AsterCosmos 是 Aster 项目的公开工程节点：系统、基础设施与档案，为运行而构建",
	},
	nav: {
		home: "首页",
		projects: "项目",
		philosophy: "理念",
		archive: "档案",
		esap: "ESAP",
		github: "GitHub",
	},
	a11y: {
		toggleTheme: "切换颜色主题",
		toggleLang: "Switch to English",
		skipToContent: "跳到正文",
		brandHome: "AsterCosmos 首页",
		menu: "导航菜单",
	},
	home: {
		hero: {
			title: "为运行而构建",
			subtitle:
				"AsterCosmos 是 Aster 项目的工程之家——{projects} 个开源项目、{sites} 个已上线站点，以及支撑整个生态持续生长的共享底座",
			primaryCta: "打开在线演示",
			secondaryCta: "在 GitHub 查看",
			stats: [
				{ value: "{projects}", label: "项目" },
				{ value: "{sites}", label: "在线站点" },
				{ value: "{foundations}", label: "工程底座" },
				{ value: "ESAP", label: "同级组织" },
			] as { value: string; label: string }[],
		},
		featured: {
			kicker: "精选产品",
			title: "AsterDrive",
			tagline: "你的文件，你的服务器。",
			body: "自托管文件基础设施，几分钟就能跑起来",
			terminalLabel: "快速试用",
			alt: "AsterDrive 网盘面板截图",
			cta: "5 分钟上手",
			repoCta: "仓库",
			alsoRunning: {
				label: "同样在运行",
				items: [
					{ name: "AsterYggdrasil", href: YGGDRASIL_SITE_URL },
					{ name: "AsterACME", href: ACME_URL },
					{ name: "AsterForge", href: FORGE_URL },
				] as { name: string; href: string }[],
				allCta: "全部项目",
			},
		},
		projects: {
			kicker: "我们的项目",
			title: "一个持续生长的开源项目生态",
			body: "自托管系统，以及支撑它们的共享底座",
			cta: "浏览全部项目",
			tabs: { systems: "系统", foundations: "底座" },
			siteLabel: "在线站点",
			repoLabel: "仓库",
		},
		foundation: {
			kicker: "底座",
			title: "AsterForge",
			body: "一个包含 37 个 crate 的运行时内核，驱动着 AsterDrive、AsterYggdrasil 等项目",
			cta: "了解更多",
			layersLabel: "四层，一个方向",
			layers: [
				{ code: "L3", name: "组合与测试支持" },
				{ code: "L2", name: "业务领域" },
				{ code: "L1", name: "基础设施" },
				{ code: "L0", name: "原语" },
			] as { code: string; name: string }[],
			how: {
				kicker: "我们如何构建",
				cta: "阅读理念",
			},
		},
		banner: {
			title: "公开构建",
			license: "代码：Apache-2.0 · 内容：CC-BY 4.0",
			cta: "在 GitHub 浏览组织",
		},
		relation: {
			kicker: "我们的关系",
			title: "AsterCosmos 与 ESAP，并肩而立，而非隶属",
			body: "两个组织，一个社区",
			cta: "了解更多",
			cardCta: "前往",
			cards: [
				{
					name: "AsterCosmos",
					body: "Aster 项目的工程之家",
					href: "",
					external: false,
				},
				{
					name: "The ESAP Project",
					body: "社区的创作之家",
					href: ESAP_URL,
					external: true,
				},
			] as { name: string; body: string; href: string; external: boolean }[],
		},
		cta: {
			title: "从 AsterDrive 开始",
			body: "五分钟快速试用，和一个持续生长的生态",
			primary: "试用 AsterDrive",
			secondary: "浏览项目",
		},
	},
	projects: {
		meta: {
			title: "项目 — AsterCosmos",
			description:
				"AsterCosmos 的公开系统与工程底座：自托管产品、共享运行时，以及让它们保持可维护的工具",
		},
		kicker: "项目",
		title: "这里的一切都是为了持续运行",
		description:
			"这里收录 AsterCommunity 有公开故事的仓库；完整列表在 GitHub 上",
		groups: [
			{
				heading: "系统",
				note: "有真实部署在运行的自托管产品",
				items: [
					{
						name: "AsterDrive",
						tagline:
							"面向小团队的自托管文件基础设施：可靠上传、跨 S3 与远程节点的存储策略、WebDAV/WOPI 与运维工具",
						href: DRIVE_GITHUB_URL,
						site: DRIVE_URL,
						tech: "Rust",
					},
					{
						name: "AsterACME",
						tagline:
							"Rust ACME 客户端与 CLI：签发、续期、部署、吊销，证书全生命周期今天就能对接真实 CA",
						href: ASTERACME_URL,
						site: ACME_URL,
						tech: "Rust",
					},
					{
						name: "AsterYggdrasil",
						tagline:
							"自托管 Minecraft 皮肤站与 Yggdrasil/authlib-injector 认证服务器",
						href: "https://github.com/AsterCommunity/AsterYggdrasil",
						site: YGGDRASIL_SITE_URL,
						tech: "Rust",
					},
					{
						name: "AsterGate",
						tagline:
							"自托管身份与授权平台：为你运行的服务提供账号、组织与 OAuth/OIDC。正在积极构建中",
						href: ASTERGATE_URL,
						site: GATE_URL,
						tech: "Rust",
					},
					{
						name: "AsterPulse",
						tagline: "分布式可用性监控系统",
						href: "https://github.com/AsterCommunity/AsterPulse",
						tech: "Rust",
					},
					{
						name: "AsterGit",
						tagline: "用 Rust 构建的轻量自托管软件开发 forge",
						href: "https://github.com/AsterCommunity/AsterGit",
						tech: "Rust",
					},
					{
						name: "AsterMail",
						tagline: "主权自托管邮件系统",
						href: "https://github.com/AsterCommunity/AsterMail",
						tech: "—",
					},
				],
			},
			{
				heading: "底座",
				note: "产品赖以构建的共享工程基础",
				items: [
					{
						name: "AsterForge",
						tagline: "Aster 服务共享的 Rust 运行时底座与基础设施内核",
						href: "https://github.com/AsterCommunity/AsterForge",
						site: FORGE_URL,
						tech: "Rust",
					},
					{
						name: "aster-automation",
						tagline:
							"AsterCommunity 仓库的确定性 GitHub PR 与 CI 生命周期自动化",
						href: "https://github.com/AsterCommunity/aster-automation",
						tech: "JavaScript",
					},
				],
			},
			{
				heading: "站点",
				note: "组织的公开门面",
				items: [
					{
						name: "www.astercosm.com",
						tagline: "本站 —— AsterCosmos 的门面",
						href: SOURCE_URL,
						tech: "Astro",
					},
					{
						name: "blog.astercosm.com",
						tagline:
							"记录 Aster 项目的构建与运维：工程取舍、发布说明，以及我们持续维护的系统",
						href: SOURCE_URL,
						site: BLOG_SITE_URL,
						tech: "Astro",
					},
					{
						name: "security.astercosm.com",
						tagline:
							"AsterCommunity 各项目的已发布安全公告，提供 OSV 与 CSAF 记录",
						href: SECURITY_PROJECTION_URL,
						site: SECURITY_SITE_URL,
						tech: "Astro",
					},
				],
			},
		],
		fullListCta: "GitHub 上的完整仓库列表",
		involve: "想参与？从仓库的 README 开始——issues 和 discussions 都开着",
	},
	philosophy: {
		meta: {
			title: "理念 — AsterCosmos",
			description:
				"AsterCosmos 如何构建：产品是正在运行的系统，从代码到维护的路径始终可见，项目从维持运行的部分开始",
		},
		kicker: "理念",
		title: "AsterCosmos 的构建方式",
		intro: "每个 AsterCosmos 项目在被称为「完成」之前必须满足的约束",
		systems: {
			title: "产品首先是正在运行的系统，不是演示样板",
			description:
				"AsterCosmos 维护那些需要长期运行的东西：自托管服务、工程底座、管理面板，以及让它们能被部署、观察和继续修改的基础设施",
			points: ["自托管产品系统", "面向开发者的工程底座", "小团队运维界面"],
		},
		infrastructure: {
			title: "从代码到维护的路径，应该一直可见",
			description:
				"让代码、服务、文档、部署和责任边界放在一起管理，不再散落在个人仓库里",
			points: [
				{
					title: "运行时与部署默认值",
					body: "每个项目都写清楚怎么跑：配置边界、部署目标，以及抵达那里的命令",
				},
				{
					title: "身份、存储、监控、自动化",
					body: "共享的运维事项由组织统一负责，各项目不用重复造轮子",
				},
				{
					title: "项目之间可维护的边界",
					body: "项目保持独立部署与修改的能力，同时不漂变成私人仓库的蔓生",
				},
			],
		},
		principles: {
			title: "我们如何工作",
			description:
				"AsterCosmos 的项目从维持运行的部分开始：部署、责任边界、配置、文档，以及重新回到维护状态的路径",
			items: [
				{
					title: "为部署而构建",
					body: "每个项目都有清晰的运行方式、配置边界和部署路径",
				},
				{
					title: "让责任边界可见",
					body: "项目、权限和维护者都容易找到",
				},
				{
					title: "记录正在运行的系统",
					body: "文档不只写给第一次安装，也写给半年后回来修东西的人",
				},
			],
		},
		practice: {
			title: "已经是事实",
			items: [
				{
					principle: "为部署而构建",
					evidence:
						"AsterDrive 提供五分钟的快速试用，以及从单容器到生产环境的文档化路径",
					cta: "快速试用文档",
					href: `${DRIVE_DOCS_URL}/start/quick-trial/`,
				},
				{
					principle: "记录正在运行的系统",
					evidence:
						"AsterDrive 落地页的截图由自动化管线从真实运行的实例截取——文档和界面永远不会脱节",
					cta: "看看这条管线",
					href: SOURCE_URL,
				},
				{
					principle: "让责任边界可见",
					evidence:
						"每个公开项目都在同一页索引上，仓库和运行站点并排——包括本网站自己",
					cta: "项目索引",
					href: "",
					page: "projects",
				},
			] as {
				principle: string;
				evidence: string;
				cta: string;
				href: string;
				page?: PageId;
			}[],
		},
	},
	archive: {
		meta: {
			title: "档案 — AsterCosmos",
			description:
				"ESAP 在 AsterCosmos 旁边，不在它下面：共享成员关系，保留各自的公开身份，档案与系统互相引用",
		},
		kicker: "档案",
		title: "ESAP 在 AsterCosmos 旁边，不在它下面",
		description:
			"ESAP 保存角色、时间线、世界构建和创作档案；AsterCosmos 保存工程项目、运行系统和技术入口。它们共享成员关系，但保留各自的公开身份",
		pillars: [
			{
				heading: "The ESAP Project",
				subheading: "创作档案",
				body: "角色、时间线、世界构建",
				cta: "访问 WeAreESAP",
				href: ESAP_URL,
			},
			{
				heading: "AsterCosmos",
				subheading: "工程入口",
				body: "工程项目、运行系统、技术入口",
				cta: "浏览 GitHub",
				href: GITHUB_ORG_URL,
			},
		],
		points: ["共享成员与信任边界", "保留各自的公开身份", "档案和系统互相引用"],
		esapSites: {
			kicker: "ESAP 站点",
			items: [
				{
					name: "weare.esaps.net",
					body: "The ESAP Project 的角色档案与主站",
					href: ESAP_URL,
				},
				{
					name: "story.esaps.net",
					body: "ESAP 世界观的长篇故事",
					href: ESAP_STORY_URL,
				},
			],
		},
		look: {
			kicker: "看一眼里面",
			caption: "角色档案，运行中",
			alt: "WeAreESAP 首页截图",
			cta: "访问 WeAreESAP",
		},
	},
	footer: {
		tagline: "AsterCosmos 公开节点。为 Aster 项目构建",
		columns: {
			site: "本站",
			community: "社区",
			esap: "ESAP",
		},
		links: {
			home: "首页",
			philosophy: "理念",
			archive: "档案",
			security: "安全公告",
			source: "本站源码",
			github: "GitHub",
			characterArchive: "角色档案",
			stories: "故事站",
		},
		copyright: "© 2026 AsterCosmos",
		license: "代码：Apache 2.0 · 内容：CC-BY 4.0 · 品牌：保留所有权利",
		badge: "ESAP 同级组织",
	},
};

const messages: Record<Lang, Messages> = { en, zh };

export function t(lang: Lang): Messages {
	return messages[lang];
}
