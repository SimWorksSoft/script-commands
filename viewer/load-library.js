const fs = require('fs')
const path = require('path')
const { parseMetaData } = require('./parse-meta')

const SRC_ROOT = path.resolve(__dirname, '..', 'src')

/**
 * @param {string} dir
 * @param {(filePath: string) => void} onFile
 */
function walkMarkdown(dir, onFile) {
	if (!fs.existsSync(dir)) return
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name)
		if (entry.isDirectory()) {
			if (entry.name === 'node_modules') continue
			walkMarkdown(full, onFile)
			continue
		}
		if (entry.isFile() && /\.md$/i.test(entry.name)) {
			onFile(full)
		}
	}
}

function isEnglishLanguage(language) {
	return String(language || '')
		.toLowerCase()
		.includes('en')
}

function isKbOverview(node) {
	return (
		/(^|[_\-])overview$/i.test(node.businessId || '') ||
		node.kbName === '概述' ||
		node.label === '概述' ||
		/^overview$/i.test(node.kbNameEn || '') ||
		/^overview$/i.test(node.label || '')
	)
}

function bySort(items) {
	return [...(items || [])].sort((a, b) => (a.sort || 0) - (b.sort || 0))
}

/**
 * Map catalog.json nodes to the public tree shape used by the official site.
 * @param {any[]} children
 * @param {string} lang
 */
function mapCatalogChildren(children, lang) {
	const isEn = isEnglishLanguage(lang)
	return bySort(children || []).map((node, index) => {
		const sort = typeof node.sort === 'number' ? node.sort : index
		if (node.type === 'article') {
			return {
				businessId: node.businessId,
				__isArticle: true,
				isArticle: true,
				kbName: node.titleZh || '',
				kbNameEn: node.titleEn || '',
				label: isEn
					? node.titleEn || node.titleZh || node.businessId
					: node.titleZh || node.titleEn || node.businessId,
				sort,
				hiddenInTree: !!node.hiddenInTree,
				children: [],
			}
		}

		const mappedChildren = mapCatalogChildren(node.children || [], lang)
		const defaultArticleId =
			node.defaultArticleId ||
			findDefaultArticleId(mappedChildren) ||
			undefined
		const overviewBusinessId =
			findOverviewBusinessId(mappedChildren) || undefined

		return {
			businessId: node.businessId,
			__isArticle: false,
			isArticle: false,
			levelName: node.titleZh || '',
			levelNameEn: node.titleEn || '',
			label: isEn
				? node.titleEn || node.titleZh || node.businessId
				: node.titleZh || node.titleEn || node.businessId,
			sort,
			defaultArticleId,
			overviewBusinessId,
			children: mappedChildren,
		}
	})
}

function findOverviewBusinessId(children) {
	for (const child of bySort(children)) {
		if (child.isArticle && isKbOverview(child) && child.businessId) {
			return child.businessId
		}
	}
	return ''
}

function findDefaultArticleId(children) {
	const overview = findOverviewBusinessId(children)
	if (overview) return overview
	for (const child of bySort(children)) {
		if (child.isArticle && child.businessId) return child.businessId
		if (!child.isArticle) {
			const nested =
				child.defaultArticleId || findDefaultArticleId(child.children)
			if (nested) return nested
		}
	}
	return ''
}

/**
 * Normalize tree for sidebar: hide hiddenInTree articles, keep folder defaults.
 * @param {any[]} nodes
 */
function normalizeCatalogTree(nodes) {
	return bySort(nodes).map((node) => toNormalizedNode(node))
}

function toNormalizedNode(node) {
	const article = !!(node.__isArticle ?? node.isArticle)
	const label =
		node.label ||
		(article
			? node.kbName || node.kbNameEn
			: node.levelName || node.levelNameEn) ||
		node.businessId

	if (article) {
		return {
			businessId: node.businessId,
			label,
			sort: node.sort || 0,
			isArticle: true,
			children: [],
			hiddenInTree: !!node.hiddenInTree,
		}
	}

	const rawChildren = bySort(node.children || [])
	const hiddenChildren = rawChildren.filter(
		(child) =>
			!!(child.__isArticle ?? child.isArticle) &&
			(typeof child.hiddenInTree === 'boolean'
				? child.hiddenInTree
				: isKbOverview(child)),
	)
	const overviewChild =
		hiddenChildren.find((child) => isKbOverview(child)) || hiddenChildren[0]

	const visibleChildren = rawChildren
		.filter((child) => {
			const isArt = !!(child.__isArticle ?? child.isArticle)
			if (!isArt) return true
			if (typeof child.hiddenInTree === 'boolean') {
				return !child.hiddenInTree
			}
			return !isKbOverview(child)
		})
		.map((child) => toNormalizedNode(child))

	const defaultArticleId =
		node.defaultArticleId ||
		overviewChild?.businessId ||
		findDefaultArticleId(rawChildren) ||
		undefined

	return {
		businessId: node.businessId,
		label,
		sort: node.sort || 0,
		isArticle: false,
		defaultArticleId,
		overviewBusinessId:
			node.overviewBusinessId || overviewChild?.businessId || undefined,
		children: visibleChildren,
	}
}

/**
 * Collect ancestor labels for breadcrumb.
 * @param {any[]} tree
 * @param {string} businessId
 * @returns {{ businessId: string, label: string }[]}
 */
function findBreadcrumb(tree, businessId) {
	const pathNodes = []
	const walk = (nodes, trail) => {
		for (const node of nodes || []) {
			const next = [...trail, { businessId: node.businessId, label: node.label }]
			if (node.businessId === businessId) {
				pathNodes.push(...next)
				return true
			}
			if (node.children?.length && walk(node.children, next)) {
				return true
			}
			if (
				!node.isArticle &&
				(node.defaultArticleId === businessId ||
					node.overviewBusinessId === businessId)
			) {
				pathNodes.push(...next, {
					businessId,
					label: node.label,
				})
				return true
			}
		}
		return false
	}
	walk(tree, [])
	// Deduplicate consecutive same businessId
	const deduped = []
	for (const item of pathNodes) {
		const last = deduped[deduped.length - 1]
		if (last && last.businessId === item.businessId) continue
		deduped.push(item)
	}
	return deduped
}

/**
 * Expand ancestor folder keys for the selected article.
 * @param {any[]} tree
 * @param {string} businessId
 */
function findExpandedKeys(tree, businessId) {
	const keys = []
	const walk = (nodes, trail) => {
		for (const node of nodes || []) {
			if (node.isArticle) {
				if (node.businessId === businessId) {
					keys.push(...trail)
					return true
				}
				continue
			}
			const nextTrail = [...trail, node.businessId]
			if (
				node.defaultArticleId === businessId ||
				node.overviewBusinessId === businessId
			) {
				keys.push(...nextTrail)
				return true
			}
			if (node.children?.length && walk(node.children, nextTrail)) {
				return true
			}
		}
		return false
	}
	walk(tree, [])
	return [...new Set(keys)]
}

/**
 * Load catalog + articles from src into memory.
 */
function loadLibrary() {
	const catalogPath = path.join(SRC_ROOT, 'catalog-script-commands.json')
	const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
	const source = catalog.source || 'FD'

	/** @type {Map<string, { zh?: any, en?: any }>} */
	const articles = new Map()
	const parseErrors = []

	walkMarkdown(SRC_ROOT, (filePath) => {
		const relative = path.relative(SRC_ROOT, filePath)
		const raw = fs.readFileSync(filePath, 'utf8')
		const parsed = parseMetaData(raw)
		if (parsed.error) {
			parseErrors.push({ file: relative, error: parsed.error })
			console.warn(`[viewer] skip ${relative}: ${parsed.error}`)
			return
		}
		const { metaData, mdContent } = parsed
		const businessId = metaData.businessId
		if (!businessId) {
			parseErrors.push({ file: relative, error: 'Missing businessId' })
			console.warn(`[viewer] skip ${relative}: Missing businessId`)
			return
		}

		const isEn = isEnglishLanguage(metaData.language)
		const localeKey = isEn ? 'en' : 'zh'
		const sort =
			metaData.sort === undefined || metaData.sort === ''
				? undefined
				: Number(metaData.sort)

		const entry = articles.get(businessId) || {}
		entry[localeKey] = {
			businessId,
			title: metaData.title || '',
			description: metaData.description || '',
			keywords: metaData.keywords || '',
			coverImg: metaData.coverImg || '',
			language: metaData.language || (isEn ? 'en-US' : 'zh-CN'),
			sort: Number.isFinite(sort) ? sort : undefined,
			titleDisplay: metaData.titleDisplay || '',
			relatedLinks: Array.isArray(metaData.relatedLinks)
				? metaData.relatedLinks
				: [],
			mdContent,
			file: relative,
		}
		articles.set(businessId, entry)
	})

	/**
	 * @param {string} businessId
	 * @param {string} lang
	 */
	function getArticle(businessId, lang) {
		const pair = articles.get(businessId)
		if (!pair) return null
		const preferEn = isEnglishLanguage(lang)
		const primary = preferEn ? pair.en || pair.zh : pair.zh || pair.en
		const secondary = preferEn ? pair.zh : pair.en
		if (!primary && !secondary) return null

		const zh = pair.zh
		const en = pair.en
		return {
			businessId,
			source,
			kbName: zh?.title || en?.title || businessId,
			kbNameEn: en?.title || zh?.title || businessId,
			description: zh?.description || '',
			descriptionEn: en?.description || '',
			keywords: zh?.keywords || '',
			keywordsEn: en?.keywords || '',
			kbMdText: zh?.mdContent || '',
			kbMdTextEn: en?.mdContent || '',
			titleDisplay: primary?.titleDisplay || secondary?.titleDisplay || '',
			relatedLinkList: primary?.relatedLinks || secondary?.relatedLinks || [],
			sort: primary?.sort ?? secondary?.sort,
			file: primary?.file || secondary?.file,
			hasZh: !!zh,
			hasEn: !!en,
		}
	}

	function getTree(lang) {
		const mapped = mapCatalogChildren(catalog.children || [], lang)
		return normalizeCatalogTree(mapped)
	}

	return {
		source,
		catalog,
		articles,
		parseErrors,
		getArticle,
		getTree,
		findBreadcrumb,
		findExpandedKeys,
		articleCount: articles.size,
	}
}

module.exports = {
	loadLibrary,
	isEnglishLanguage,
	SRC_ROOT,
}
