/**
 * Markdown renderer aligned with Web-Official-1 app/plugins/markdown-it.ts
 * Same plugins, options, highlight languages, and versions.
 */
import MarkdownIt from 'markdown-it'
import markdownItKatex from '@iktakahiro/markdown-it-katex'
import katex from 'katex'
import markdownItFootnote from 'markdown-it-footnote'
import markdownItAttrs from 'markdown-it-attrs'
import markdownItAnchor from 'markdown-it-anchor'
import markdownItReplaceLink from 'markdown-it-replace-link'
import hljs from 'highlight.js/lib/core'
import python from 'highlight.js/lib/languages/python'
import matlab from 'highlight.js/lib/languages/matlab'
import bash from 'highlight.js/lib/languages/bash'
import dos from 'highlight.js/lib/languages/dos'
import powershell from 'highlight.js/lib/languages/powershell'
import msf from './hightlightjs-msf.mjs'
import {
	titleToAnchorFilter,
	cleanMarkdownTitle,
} from './slug.cjs'

hljs.registerLanguage('python', python)
hljs.registerLanguage('matlab', matlab)
hljs.registerLanguage('bash', bash)
hljs.registerLanguage('dos', dos)
hljs.registerLanguage('powershell', powershell)
hljs.registerLanguage('msf', msf)

/**
 * @param {{ source?: string, lang?: string }} [linkContext]
 */
export function createMarkdownIt(linkContext = {}) {
	const source = linkContext.source || 'FD'
	const lang = linkContext.lang || 'zh-CN'

	const md = new MarkdownIt({
		html: true,
		breaks: true,
		linkify: false,
		langPrefix: 'language-',
		typographer: false,
		highlight: function (str, langName) {
			if (langName === 'mermaid') {
				return `<div class="mermaid">${str}</div>`
			}
			if (langName === 'math') {
				return `<pre class="katex-math-block">${str}</pre>`
			}
			if (langName && hljs.getLanguage(langName)) {
				try {
					return `<pre class="hljs"><code class="language-${langName}">${hljs.highlight(str, { language: langName, ignoreIllegals: true }).value}</code></pre>`
				} catch (__) {
					return `<pre class="hljs"><code class="language-${langName}">${md.utils.escapeHtml(str)}</code></pre>`
				}
			}
			return `<pre class="hljs"><code>${md.utils.escapeHtml(str)}</code></pre>`
		},
	})
		.use(markdownItKatex, { katex })
		.use(markdownItReplaceLink, {
			replaceLink: function (link) {
				const imgReg = /(\.jpg|\.jpeg|\.png|\.gif|\.webp)$/gi
				if (imgReg.test(link)) {
					return link
				}
				const localReg = /\/localhost/gi
				if (localReg.test(link)) {
					const [pureLink, hash] = link.split('#')
					const pathParts = pureLink
						.split('/')
						.filter((item) => item && item !== 'localhost')
					const q = new URLSearchParams({ source })
					if (String(lang).toLowerCase().includes('en')) {
						q.set('lang', 'en-US')
					}
					let newLink = '/' + pathParts.join('/') + '?' + q.toString()
					if (hash) {
						newLink += '#' + hash
					}
					return newLink
				}
				return link
			},
		})
		.use(markdownItFootnote)
		.use(markdownItAttrs, {
			leftDelimiter: '{{{',
			rightDelimiter: '}}}',
			allowedAttributes: ['width', 'height'],
		})
		.use(markdownItAnchor, {
			permalink: markdownItAnchor.permalink.linkInsideHeader({
				symbol: '#',
				placement: 'after',
				class: 'header-anchor-custom',
				space: true,
				ariaHidden: true,
			}),
			slugify: (title) => titleToAnchorFilter(cleanMarkdownTitle(title)),
		})

	// Web-Official-1 only registers markdown-it-mermaid on the client
	// (import.meta.client). Server-side HTML uses highlight() for mermaid
	// fences; the browser runs mermaid.js against .mermaid nodes.

	const defaultRender =
		md.renderer.rules.image ||
		function (tokens, idx, options, env, self) {
			return self.renderToken(tokens, idx, options)
		}
	md.renderer.rules.image = function (tokens, idx, options, env, self) {
		const token = tokens[idx]
		if (token) {
			token.attrPush(['class', 'md-img-viewer'])
		}
		return defaultRender(tokens, idx, options, env, self)
	}

	return md
}

/** @type {Map<string, import('markdown-it')>} */
const mdCache = new Map()

function getMarkdownIt(linkContext = {}) {
	const source = linkContext.source || 'FD'
	const lang = linkContext.lang || 'zh-CN'
	const key = `${source}::${lang}`
	let md = mdCache.get(key)
	if (!md) {
		md = createMarkdownIt(linkContext)
		mdCache.set(key, md)
	}
	return md
}

/**
 * @param {string} content
 * @param {{ source?: string, lang?: string }} [linkContext]
 */
export function renderMarkdown(content, linkContext = {}) {
	return getMarkdownIt(linkContext).render(String(content || ''))
}
