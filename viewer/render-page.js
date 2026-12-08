const { isEnglishLanguage } = require('./load-library')
const { extractTocFromMarkdown } = require('./markdown/slug.cjs')

function escapeHtml(text) {
	return String(text || '')
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;')
}

function buildTreeHtml(nodes, currentId, depth = 0) {
	if (!nodes?.length) return ''
	return nodes
		.map((node) => {
			const hasChildren = !!(node.children && node.children.length)
			const isArticle = !!node.isArticle
			const selected = isArticle && node.businessId === currentId
			const label = escapeHtml(node.label || node.businessId)
			const targetId = isArticle
				? node.businessId
				: node.defaultArticleId || node.overviewBusinessId || ''
			const dataAttrs = [
				`data-id="${escapeHtml(node.businessId)}"`,
				`data-article="${isArticle ? '1' : '0'}"`,
				targetId ? `data-target="${escapeHtml(targetId)}"` : '',
				hasChildren ? 'data-folder="1"' : '',
			]
				.filter(Boolean)
				.join(' ')

			const labelClass = isArticle
				? selected
					? 'tree-label article selected'
					: 'tree-label article'
				: 'tree-label folder'

			const chevron = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`

			return `<li class="tree-item${selected ? ' is-selected' : ''}${hasChildren ? ' has-children' : ''}" ${dataAttrs}>
				<div class="tree-row">
					<a class="${labelClass}" href="#" title="${label}"><span class="tree-label-text">${label}</span></a>
					${
						hasChildren
							? `<button type="button" class="tree-toggle" aria-label="toggle">${chevron}</button>`
							: ''
					}
				</div>
				${
					hasChildren
						? `<ul class="tree-children">${buildTreeHtml(node.children, currentId, depth + 1)}</ul>`
						: ''
				}
			</li>`
		})
		.join('\n')
}

function buildBreadcrumbHtml(items, source, lang) {
	if (!items?.length) return ''
	const q = new URLSearchParams({ source })
	if (isEnglishLanguage(lang)) q.set('lang', 'en-US')
	return items
		.map((item, index) => {
			const label = escapeHtml(item.label || item.businessId)
			const isLast = index === items.length - 1
			const sep =
				index < items.length - 1
					? `<span class="sep" aria-hidden="true">›</span>`
					: ''
			if (isLast || !item.businessId) {
				return `<span class="crumb current">${label}</span>${sep}`
			}
			return `<a class="crumb" href="/knowledge-base/${encodeURIComponent(item.businessId)}?${q.toString()}" data-business-id="${escapeHtml(item.businessId)}">${label}</a>${sep}`
		})
		.join('')
}

function buildTocHtml(toc, labels) {
	if (!toc?.length) return ''
	const items = toc
		.map(
			(item) =>
				`<li class="toc-item toc-level-${item.level}" data-id="${escapeHtml(item.uniqueId || item.id)}"><a class="toc-link" href="#${escapeHtml(item.uniqueId || item.id)}">${escapeHtml(item.title)}</a></li>`,
		)
		.join('')
	return `<div class="content-toc">
		<h2>${escapeHtml(labels.inThisArticle)}</h2>
		<nav class="toc-nav">
			<div class="toc-indicator" id="toc-indicator" style="top:0;height:0"></div>
			<ul class="toc-list">${items}</ul>
		</nav>
	</div>`
}

function resolveRelatedHref(url, source, lang) {
	const raw = String(url || '').trim()
	if (!raw) return ''
	if (/^https?:\/\//i.test(raw)) return raw

	let path = raw.startsWith('/localhost')
		? raw.replace('/localhost', '') || '/'
		: raw
	const [pureLink, hash] = path.split('#')
	if (/^\/knowledge-base\//i.test(pureLink)) {
		const q = new URLSearchParams({ source: source || 'FD' })
		if (isEnglishLanguage(lang)) q.set('lang', 'en-US')
		return `${pureLink}?${q.toString()}${hash ? `#${hash}` : ''}`
	}
	return `${pureLink || '/'}${hash ? `#${hash}` : ''}`
}

/**
 * Title tags come from relatedLinks only (name + url), not keywords.
 * @param {Array<{ name?: string, url?: string }>|undefined} relatedLinks
 * @param {string} source
 * @param {string} lang
 */
function buildRelatedLinksHtml(relatedLinks, source, lang) {
	const list = Array.isArray(relatedLinks) ? relatedLinks : []
	const items = list
		.filter((item) => item && item.name && item.url)
		.map((item) => {
			const href = resolveRelatedHref(item.url, source, lang)
			const external = /^https?:\/\//i.test(href)
			const extra = external
				? ' target="_blank" rel="noopener noreferrer"'
				: ''
			return `<a class="badge" href="${escapeHtml(href)}"${extra}>${escapeHtml(item.name)}</a>`
		})
	if (!items.length) return ''
	return `<div class="keywords related-links">${items.join('')}</div>`
}

function getLabels(lang, libraryTitle) {
	const isEn = isEnglishLanguage(lang)
	return isEn
		? {
				filter: 'Filter',
				contents: 'Contents',
				collapseSidebar: 'Collapse sidebar',
				expandSidebar: 'Expand sidebar',
				resizeSidebar: 'Resize sidebar',
				inThisArticle: 'In this article',
				noData: 'No article content',
				invalidSource: 'Invalid source',
				knowledgeBase: 'Knowledge Base',
				zh: '中文',
				en: 'English',
				language: 'Language',
				theme: 'Theme',
				themeLight: 'Light',
				themeDark: 'Dark',
				themeSystem: 'System',
				title: libraryTitle || 'Knowledge Base',
			}
		: {
				filter: '筛选',
				contents: '目录',
				collapseSidebar: '收起目录',
				expandSidebar: '展开目录',
				resizeSidebar: '调整目录宽度',
				inThisArticle: '本文目录',
				noData: '暂无文章内容',
				invalidSource: '无效的来源参数',
				knowledgeBase: '知识库',
				zh: '中文',
				en: 'English',
				language: '语言',
				theme: '主题',
				themeLight: '浅色',
				themeDark: '深色',
				themeSystem: '跟随系统',
				title: libraryTitle || '知识库',
			}
}

function resolveArticleTitle(article, businessId, lang) {
	const isEn = isEnglishLanguage(lang)
	if (!article) return businessId
	return isEn
		? article.kbNameEn || article.kbName || businessId
		: article.kbName || article.kbNameEn || businessId
}

function buildBodyBlock({
	invalidSource,
	article,
	renderedHtml,
	articleTitle,
	relatedLinks,
	source,
	lang,
	labels,
}) {
	if (invalidSource) {
		return `<div class="kb-empty">${escapeHtml(labels.invalidSource)}</div>`
	}
	if (!(article && renderedHtml)) {
		return `<div class="kb-empty">${escapeHtml(labels.noData)}</div>`
	}
	const showTitle =
		article.titleDisplay === 'Y' ||
		article.titleDisplay === '' ||
		article.titleDisplay == null
	return `${
		showTitle
			? `<div class="article-title"><h1>${escapeHtml(articleTitle)}</h1>${buildRelatedLinksHtml(relatedLinks, source, lang)}</div>`
			: ''
	}<div class="general-markdown-wrapper"><div class="github-markdown-body">${renderedHtml}</div></div>`
}

/**
 * JSON payload for soft navigation (sidebar stays mounted).
 * @param {object} opts
 */
function buildPartial(opts) {
	const {
		source,
		lang,
		businessId,
		librarySource,
		invalidSource,
		article,
		breadcrumb,
		expandedKeys,
		libraryTitle,
		renderedHtml,
		toc,
	} = opts
	const isEn = isEnglishLanguage(lang)
	const labels = getLabels(lang, libraryTitle)
	const articleTitle = resolveArticleTitle(article, businessId, lang)
	const relatedLinks = article?.relatedLinkList || []
	const tocItems =
		toc ||
		(article
			? extractTocFromMarkdown(
					isEn
						? article.kbMdTextEn || article.kbMdText || ''
						: article.kbMdText || article.kbMdTextEn || '',
					[1, 2, 3],
				)
			: [])
	const tocHtml = buildTocHtml(tocItems, labels)
	const src = source || librarySource
	const breadcrumbHtml = buildBreadcrumbHtml(
		breadcrumb || [],
		src,
		lang,
	)
	const bodyHtml = buildBodyBlock({
		invalidSource,
		article,
		renderedHtml,
		articleTitle,
		relatedLinks,
		source: src,
		lang,
		labels,
	})
	const pageTitle = `${articleTitle || businessId} · ${labels.title}`
	return {
		businessId,
		pageTitle,
		bodyHtml,
		tocHtml,
		breadcrumbHtml,
		expandedKeys: expandedKeys || [],
		zhHref: `/knowledge-base/${encodeURIComponent(businessId)}?source=${encodeURIComponent(src)}`,
		enHref: `/knowledge-base/${encodeURIComponent(businessId)}?source=${encodeURIComponent(src)}&lang=en-US`,
	}
}

/**
 * @param {object} opts
 */
function renderPage(opts) {
	const {
		source,
		lang,
		businessId,
		librarySource,
		invalidSource,
		tree,
		expandedKeys,
		libraryTitle,
	} = opts

	const isEn = isEnglishLanguage(lang)
	const labels = getLabels(lang, libraryTitle)
	const partial = buildPartial(opts)
	const treeHtml = buildTreeHtml(tree || [], businessId)
	const expandedJson = JSON.stringify(expandedKeys || [])
	const pageTitle = escapeHtml(partial.pageTitle)
	const src = source || librarySource

	return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'zh-CN'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${pageTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/katex@0.16.25/katex.min.css" />
  <link rel="stylesheet" href="/viewer-assets/page.css" />
  <link rel="stylesheet" href="/viewer-assets/markdown-theme.css" />
  <link rel="stylesheet" href="/viewer-assets/markdown-theme-dark.css" />
  <link rel="stylesheet" href="/viewer-assets/theme.css" />
  <script>
    (function () {
      try {
        var key = 'kb-viewer-color-mode';
        var pref = localStorage.getItem(key) || 'system';
        var dark =
          pref === 'dark' ||
          (pref !== 'light' &&
            window.matchMedia &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);
        document.documentElement.classList.toggle('dark', !!dark);
        document.documentElement.dataset.theme = pref;
      } catch (e) {}
    })();
  </script>
</head>
<body>
  ${
		invalidSource
			? `<div class="kb-alert">${escapeHtml(labels.invalidSource)}: ${escapeHtml(source)}</div>`
			: ''
	}
  <div class="kb-page">
    <div class="kb-layout" id="kb-layout">
      <aside class="kb-sidebar custom-scrollbar" id="sidebar">
        <div class="filter-wrap">
          <span class="filter-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </span>
          <input id="tree-filter" class="filter-input" type="text" placeholder="${escapeHtml(labels.filter)}" autocomplete="off" />
          <kbd class="filter-kbd" id="filter-kbd">/</kbd>
          <button type="button" class="filter-clear" id="filter-clear" hidden aria-label="clear">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
          </button>
        </div>
        <ul class="tree" id="kb-tree">${treeHtml}</ul>
      </aside>
      <div class="kb-resizer" id="kb-resizer" role="separator" aria-orientation="vertical" aria-label="${escapeHtml(labels.resizeSidebar)}" tabindex="0">
        <svg class="kb-resizer-grip" xmlns="http://www.w3.org/2000/svg" width="10" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="9" cy="12" r="1"></circle><circle cx="9" cy="5" r="1"></circle><circle cx="9" cy="19" r="1"></circle>
          <circle cx="15" cy="12" r="1"></circle><circle cx="15" cy="5" r="1"></circle><circle cx="15" cy="19" r="1"></circle>
        </svg>
        <button type="button" class="kb-resizer-toggle" id="sidebar-toggle" title="${escapeHtml(labels.collapseSidebar)}" aria-label="${escapeHtml(labels.collapseSidebar)}" data-label-collapse="${escapeHtml(labels.collapseSidebar)}" data-label-expand="${escapeHtml(labels.expandSidebar)}">
          <svg class="kb-resizer-chevron kb-resizer-chevron-collapse" xmlns="http://www.w3.org/2000/svg" width="16" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          <svg class="kb-resizer-chevron kb-resizer-chevron-expand" xmlns="http://www.w3.org/2000/svg" width="16" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      <main class="kb-main" id="kb-main">
        <div class="mobile-nav">
          <button type="button" id="toggle-sidebar">${escapeHtml(labels.contents)}</button>
        </div>
        <div class="kb-main-header">
          <nav class="breadcrumb" id="kb-breadcrumb" aria-label="Breadcrumb">${partial.breadcrumbHtml}</nav>
          <div class="kb-header-actions">
            <div class="kb-dropdown" id="theme-switch" data-dropdown>
              <button type="button" class="kb-dropdown-trigger" id="theme-switch-trigger" aria-expanded="false" aria-haspopup="listbox" aria-label="${escapeHtml(labels.theme)}">
                <span class="kb-dropdown-value" id="theme-switch-label">${escapeHtml(labels.themeSystem)}</span>
                <svg class="kb-dropdown-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="kb-dropdown-menu" id="theme-switch-menu" role="listbox" hidden>
                <button type="button" class="kb-dropdown-item" role="option" data-theme="light">${escapeHtml(labels.themeLight)}</button>
                <button type="button" class="kb-dropdown-item" role="option" data-theme="dark">${escapeHtml(labels.themeDark)}</button>
                <button type="button" class="kb-dropdown-item" role="option" data-theme="system">${escapeHtml(labels.themeSystem)}</button>
              </div>
            </div>
            <div class="kb-dropdown" id="lang-switch" data-dropdown>
              <button type="button" class="kb-dropdown-trigger" id="lang-switch-trigger" aria-expanded="false" aria-haspopup="listbox" aria-label="${escapeHtml(labels.language)}">
                <span class="kb-dropdown-value" id="lang-switch-label">${escapeHtml(isEn ? labels.en : labels.zh)}</span>
                <svg class="kb-dropdown-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="kb-dropdown-menu" id="lang-switch-menu" role="listbox" hidden>
                <a class="kb-dropdown-item${isEn ? '' : ' active'}" role="option" href="${partial.zhHref}" data-lang="zh">${escapeHtml(labels.zh)}</a>
                <a class="kb-dropdown-item${isEn ? ' active' : ''}" role="option" href="${partial.enHref}" data-lang="en">${escapeHtml(labels.en)}</a>
              </div>
            </div>
          </div>
        </div>
        <div class="kb-content-row">
          <div class="kb-article" id="kb-article">${partial.bodyHtml}</div>
          <aside class="kb-toc-panel custom-scrollbar" id="kb-toc-panel">${partial.tocHtml}</aside>
        </div>
      </main>
    </div>
  </div>
  <script type="module">
    import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.12.3/dist/mermaid.esm.min.mjs';
    mermaid.initialize({ startOnLoad: false, securityLevel: 'loose' });
    window.mermaid = mermaid;
    window.__runMermaid = function () {
      var nodes = document.querySelectorAll('#kb-article .mermaid');
      if (!nodes.length) return Promise.resolve();
      return mermaid.run({ nodes: Array.prototype.slice.call(nodes) });
    };
    window.__runMermaid();
  </script>
  <script>
    window.__KB_VIEWER__ = {
      source: ${JSON.stringify(src)},
      lang: ${JSON.stringify(lang)},
      businessId: ${JSON.stringify(businessId)},
      expanded: ${expandedJson}
    };
  </script>
  <script src="/viewer-assets/page.js" defer></script>
</body>
</html>`
}

module.exports = {
	renderPage,
	buildPartial,
}
