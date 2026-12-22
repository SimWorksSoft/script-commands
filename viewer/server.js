const fs = require('fs')
const path = require('path')
const express = require('express')
const { loadLibrary, isEnglishLanguage } = require('./load-library')
const { renderPage, buildPartial } = require('./render-page')
const { extractTocFromMarkdown } = require('./markdown/slug.cjs')

const PORT = Number(process.env.PORT) || 4175
const SRC_ROOT = path.resolve(__dirname, '..', 'src')
const ENTRY_BUSINESS_ID = 'Script-Commands_script-commands-overview'
const KNOWN_SOURCES = new Set(['SCRIPT_COMMANDS'])
const RELOAD_DEBOUNCE_MS = 250

const libraryTitles = {
	SCRIPT_COMMANDS: 'Script Commands',
}

const knowledgeBaseLabel = {
	'zh-CN': '知识库',
	'en-US': 'Knowledge Base',
}

async function main() {
	const { renderMarkdown } = await import('./markdown/create-md.mjs')
	let library = loadLibrary()
	let contentVersion = Date.now()
	/** @type {Map<string, object>} */
	const partialCache = new Map()
	/** @type {Set<import('express').Response>} */
	const liveClients = new Set()
	let reloadTimer = null

	function broadcastLive() {
		const payload = `data: ${JSON.stringify({ version: contentVersion })}\n\n`
		for (const client of liveClients) {
			client.write(payload)
		}
	}

	function reloadLibrary(reason) {
		try {
			library = loadLibrary()
			contentVersion = Date.now()
			partialCache.clear()
			console.log(
				`[viewer] reloaded (${reason}): ${library.articleCount} articles`,
			)
			if (library.parseErrors.length) {
				console.log(
					`[viewer] ${library.parseErrors.length} markdown file(s) skipped due to parse errors`,
				)
			}
			broadcastLive()
		} catch (err) {
			console.error('[viewer] reload failed:', err)
		}
	}

	function getCachedPartial(businessId, lang, build) {
		const key = `${contentVersion}::${businessId}::${lang}`
		if (partialCache.has(key)) return partialCache.get(key)
		const value = build()
		partialCache.set(key, value)
		return value
	}

	function scheduleReload(reason) {
		clearTimeout(reloadTimer)
		reloadTimer = setTimeout(() => reloadLibrary(reason), RELOAD_DEBOUNCE_MS)
	}

	function shouldReload(filename) {
		if (!filename) return true
		const normalized = String(filename).replace(/\\/g, '/')
		return (
			/\.md$/i.test(normalized) ||
			/(^|\/)catalog\.json$/i.test(normalized)
		)
	}

	const app = express()

	app.use('/viewer-assets', express.static(path.join(__dirname, 'assets')))
	app.use(
		'/katex@0.16.25',
		express.static(path.join(__dirname, 'public', 'katex@0.16.25')),
	)

	app.get('/viewer-live', (req, res) => {
		res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
		res.setHeader('Cache-Control', 'no-cache, no-transform')
		res.setHeader('Connection', 'keep-alive')
		res.flushHeaders?.()
		res.write(`data: ${JSON.stringify({ version: contentVersion })}\n\n`)
		liveClients.add(res)
		req.on('close', () => {
			liveClients.delete(res)
		})
	})

	app.get('/', (req, res) => {
		res.redirect(
			`/knowledge-base/${encodeURIComponent(ENTRY_BUSINESS_ID)}?source=${encodeURIComponent(library.source || 'SCRIPT_COMMANDS')}`,
		)
	})

	app.get('/knowledge-base/a2ItY2F0YWxvZy05ZjNjN2E4Yg', (req, res) => {
		const catalogFile = path.resolve(
			__dirname,
			'..',
			'a2ItY2F0YWxvZy05ZjNjN2E4Yg',
		)
		if (!fs.existsSync(catalogFile)) {
			res.status(404).json({ error: 'Catalog not generated yet' })
			return
		}
		res.type('application/json; charset=utf-8').sendFile(catalogFile)
	})

	app.get('/knowledge-base/:businessId', (req, res) => {
		const businessId = req.params.businessId
		const querySource =
			typeof req.query.source === 'string' ? req.query.source : ''
		const langRaw =
			typeof req.query.lang === 'string' ? req.query.lang : 'zh-CN'
		const lang = isEnglishLanguage(langRaw) ? 'en-US' : 'zh-CN'
		const wantPartial =
			req.query.partial === '1' ||
			(typeof req.headers.accept === 'string' &&
				req.headers.accept.includes('application/json'))

		const invalidSource = !!querySource && !KNOWN_SOURCES.has(querySource)
		const source = querySource || library.source || 'FD'
		const tree = library.getTree(lang)
		const libraryTitle =
			libraryTitles[library.source] || 'Knowledge Base'

		if (invalidSource || (querySource && querySource !== library.source)) {
			const payload = {
				source: querySource || source,
				lang,
				businessId,
				librarySource: library.source,
				invalidSource: true,
				tree,
				article: null,
				breadcrumb: [],
				expandedKeys: [],
				libraryTitle,
				renderedHtml: '',
				toc: [],
			}
			if (wantPartial) {
				res
					.status(querySource && !KNOWN_SOURCES.has(querySource) ? 400 : 200)
					.json(getCachedPartial(businessId, lang, () => buildPartial(payload)))
				return
			}
			res.status(querySource && !KNOWN_SOURCES.has(querySource) ? 400 : 200)
			res.type('html').send(renderPage(payload))
			return
		}

		const article = library.getArticle(businessId, lang)
		const mdText = article
			? isEnglishLanguage(lang)
				? article.kbMdTextEn || article.kbMdText
				: article.kbMdText || article.kbMdTextEn
			: ''
		const renderedHtml = mdText
			? renderMarkdown(mdText, { source, lang })
			: ''
		const toc = mdText ? extractTocFromMarkdown(mdText, [1, 2, 3]) : []

		const crumbTrail = library.findBreadcrumb(tree, businessId)
		const breadcrumb = [
			{
				businessId: '',
				label: knowledgeBaseLabel[lang],
			},
			{
				businessId: 'knowledge-base_overview',
				label: libraryTitles[library.source] || library.source,
			},
			...crumbTrail.filter(
				(item) => item.businessId !== 'knowledge-base_overview',
			),
		]
		const expandedKeys = library.findExpandedKeys(tree, businessId)
		const payload = {
			source,
			lang,
			businessId,
			librarySource: library.source,
			invalidSource: false,
			tree,
			article,
			breadcrumb,
			expandedKeys,
			libraryTitle,
			renderedHtml,
			toc,
		}

		if (wantPartial) {
			res.setHeader('Cache-Control', 'no-store')
			res.json(
				getCachedPartial(businessId, lang, () => buildPartial(payload)),
			)
			return
		}

		res.type('html').send(renderPage(payload))
	})

	app.use((req, res) => {
		res.status(404).type('text').send('Not Found')
	})

	try {
		const watcher = fs.watch(
			SRC_ROOT,
			{ recursive: true },
			(_eventType, filename) => {
				if (!shouldReload(filename)) return
				scheduleReload(filename || 'src')
			},
		)
		watcher.on('error', (err) => {
			console.error(
				'[viewer] src watch error (live reload may stop):',
				err.message || err,
			)
		})
		console.log(`[viewer] watching ${SRC_ROOT}`)
	} catch (err) {
		console.error(
			'[viewer] failed to watch src; restart npm start after edits:',
			err.message || err,
		)
	}

	app.listen(PORT, () => {
		const entry = `http://127.0.0.1:${PORT}/knowledge-base/${encodeURIComponent(ENTRY_BUSINESS_ID)}?source=${encodeURIComponent(library.source || 'SCRIPT_COMMANDS')}`
		console.log(
			`[viewer] loaded ${library.articleCount} articles from ${SRC_ROOT}`,
		)
		if (library.parseErrors.length) {
			console.log(
				`[viewer] ${library.parseErrors.length} markdown file(s) skipped due to parse errors`,
			)
		}
		console.log(`[viewer] markdown renderer: Web-Official-1 compatible`)
		console.log(`[viewer] live reload: on (save .md / catalog.json to refresh)`)
		console.log(`[viewer] listening on http://127.0.0.1:${PORT}`)
		console.log(`[viewer] open ${entry}`)
	})
}

main().catch((err) => {
	console.error('[viewer] failed to start:', err)
	process.exit(1)
})
