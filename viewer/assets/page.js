;(function () {
	var cfg = window.__KB_VIEWER__ || {}
	var source = cfg.source || 'FD'
	var lang = cfg.lang || 'zh-CN'
	var currentId = cfg.businessId || ''
	var tree = document.getElementById('kb-tree')
	var articleEl = document.getElementById('kb-article')
	var tocPanel = document.getElementById('kb-toc-panel')
	var breadcrumbEl = document.getElementById('kb-breadcrumb')
	var mainEl = document.getElementById('kb-main')
	var langSwitch = document.getElementById('lang-switch')
	var themeSwitch = document.getElementById('theme-switch')
	var themeLabel = document.getElementById('theme-switch-label')
	var langLabel = document.getElementById('lang-switch-label')
	var sidebar = document.getElementById('sidebar')
	var navToken = 0
	var tocObserver = null
	var isEn = String(lang).toLowerCase().indexOf('en') >= 0
	/** @type {AbortController|null} */
	var activeAbort = null
	/** @type {Map<string, object>} */
	var partialCache = new Map()
	var contentVersion = null
	var THEME_KEY = 'kb-viewer-color-mode'

	function closeDropdown(root) {
		if (!root) return
		root.classList.remove('is-open')
		var trigger = root.querySelector('.kb-dropdown-trigger')
		var menu = root.querySelector('.kb-dropdown-menu')
		if (trigger) trigger.setAttribute('aria-expanded', 'false')
		if (menu) menu.hidden = true
	}

	function openDropdown(root) {
		if (!root) return
		document.querySelectorAll('.kb-dropdown.is-open').forEach(function (el) {
			if (el !== root) closeDropdown(el)
		})
		root.classList.add('is-open')
		var trigger = root.querySelector('.kb-dropdown-trigger')
		var menu = root.querySelector('.kb-dropdown-menu')
		if (trigger) trigger.setAttribute('aria-expanded', 'true')
		if (menu) menu.hidden = false
	}

	function toggleDropdown(root) {
		if (!root) return
		if (root.classList.contains('is-open')) closeDropdown(root)
		else openDropdown(root)
	}

	;(function initDropdowns() {
		document.querySelectorAll('.kb-dropdown[data-dropdown]').forEach(function (root) {
			var trigger = root.querySelector('.kb-dropdown-trigger')
			if (!trigger) return
			trigger.addEventListener('click', function (e) {
				e.preventDefault()
				e.stopPropagation()
				toggleDropdown(root)
			})
		})
		document.addEventListener('click', function (e) {
			document.querySelectorAll('.kb-dropdown.is-open').forEach(function (root) {
				if (!root.contains(e.target)) closeDropdown(root)
			})
		})
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape') {
				document.querySelectorAll('.kb-dropdown.is-open').forEach(closeDropdown)
			}
		})
	})()

	function resolveDark(pref) {
		if (pref === 'dark') return true
		if (pref === 'light') return false
		return !!(
			window.matchMedia &&
			window.matchMedia('(prefers-color-scheme: dark)').matches
		)
	}

	function themeOptionLabel(mode) {
		if (!themeSwitch) return mode
		var item = themeSwitch.querySelector('[data-theme="' + mode + '"]')
		return (item && item.textContent.trim()) || mode
	}

	function applyTheme(pref) {
		var mode = pref === 'light' || pref === 'dark' || pref === 'system' ? pref : 'system'
		var dark = resolveDark(mode)
		document.documentElement.classList.toggle('dark', dark)
		document.documentElement.dataset.theme = mode
		try {
			localStorage.setItem(THEME_KEY, mode)
		} catch (err) {}
		if (themeSwitch) {
			themeSwitch.querySelectorAll('[data-theme]').forEach(function (btn) {
				btn.classList.toggle('active', btn.getAttribute('data-theme') === mode)
			})
		}
		if (themeLabel) themeLabel.textContent = themeOptionLabel(mode)
	}

	;(function initTheme() {
		var pref = 'system'
		try {
			pref = localStorage.getItem(THEME_KEY) || 'system'
		} catch (err) {}
		applyTheme(pref)
		if (themeSwitch) {
			themeSwitch.addEventListener('click', function (e) {
				var btn = e.target && e.target.closest && e.target.closest('[data-theme]')
				if (!btn || !themeSwitch.contains(btn)) return
				e.preventDefault()
				applyTheme(btn.getAttribute('data-theme'))
				closeDropdown(themeSwitch)
			})
		}
		if (window.matchMedia) {
			var mq = window.matchMedia('(prefers-color-scheme: dark)')
			var onChange = function () {
				var current = 'system'
				try {
					current = localStorage.getItem(THEME_KEY) || 'system'
				} catch (err) {}
				if (current === 'system') applyTheme('system')
			}
			if (mq.addEventListener) mq.addEventListener('change', onChange)
			else if (mq.addListener) mq.addListener(onChange)
		}
	})()

	if (langSwitch) {
		langSwitch.addEventListener('click', function (e) {
			var link = e.target && e.target.closest && e.target.closest('a[data-lang]')
			if (!link || !langSwitch.contains(link)) return
			if (langLabel) langLabel.textContent = link.textContent.trim()
			langSwitch.querySelectorAll('[data-lang]').forEach(function (item) {
				item.classList.toggle('active', item === link)
			})
			closeDropdown(langSwitch)
		})
	}

	function articleUrl(businessId, opts) {
		var q = new URLSearchParams({ source: source })
		if (isEn) q.set('lang', 'en-US')
		if (opts && opts.partial) q.set('partial', '1')
		var url =
			'/knowledge-base/' +
			encodeURIComponent(businessId) +
			'?' +
			q.toString()
		if (opts && opts.hash) {
			var hash = String(opts.hash)
			if (hash.charAt(0) !== '#') hash = '#' + hash
			url += hash
		}
		return url
	}

	function scrollToHash(hash) {
		if (!hash) return
		var raw = String(hash)
		if (raw.charAt(0) !== '#') raw = '#' + raw
		var id
		try {
			id = decodeURIComponent(raw.slice(1))
		} catch (err) {
			id = raw.slice(1)
		}
		if (!id) return
		var target =
			document.getElementById(id) ||
			document.querySelector('[id="' + CSS.escape(id) + '"]')
		if (!target) return
		var scroller = mainEl || window
		if (scroller === window) {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' })
			return
		}
		var top =
			target.getBoundingClientRect().top -
			scroller.getBoundingClientRect().top +
			scroller.scrollTop -
			12
		scroller.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
	}

	function cacheKey(businessId) {
		return String(contentVersion || 0) + '::' + businessId + '::' + lang
	}

	function expandAllFolders() {
		if (!tree) return
		tree.querySelectorAll('.tree-item[data-folder="1"]').forEach(function (item) {
			item.classList.remove('collapsed')
		})
	}

	function ensureExpanded(keys) {
		if (!tree || !keys || !keys.length) return
		keys.forEach(function (id) {
			var item = tree.querySelector(
				'.tree-item[data-folder="1"][data-id="' + CSS.escape(id) + '"]',
			)
			if (item) item.classList.remove('collapsed')
		})
	}

	function clearPending() {
		if (!tree) return
		tree.querySelectorAll('.tree-item.is-pending').forEach(function (item) {
			item.classList.remove('is-pending')
		})
	}

	function setSelected(businessId) {
		if (!tree) return
		clearPending()
		tree.querySelectorAll('.tree-item.is-selected').forEach(function (item) {
			item.classList.remove('is-selected')
			var label = item.querySelector(':scope > .tree-row .tree-label')
			if (label) label.classList.remove('selected')
		})
		var match = tree.querySelector(
			'.tree-item[data-article="1"][data-id="' +
				CSS.escape(businessId) +
				'"]',
		)
		if (!match) return
		match.classList.add('is-selected')
		var link = match.querySelector(':scope > .tree-row .tree-label')
		if (link) link.classList.add('selected')
		var parent = match.parentElement
		while (parent) {
			var folder = parent.closest('.tree-item[data-folder="1"]')
			if (!folder) break
			folder.classList.remove('collapsed')
			parent = folder.parentElement
		}
	}

	function markPending(businessId) {
		if (!tree) return
		clearPending()
		var match = tree.querySelector(
			'.tree-item[data-article="1"][data-id="' +
				CSS.escape(businessId) +
				'"]',
		)
		if (match && !match.classList.contains('is-selected')) {
			match.classList.add('is-pending')
		}
	}

	function bindToc() {
		if (tocObserver) {
			tocObserver.disconnect()
			tocObserver = null
		}
		var tocLinks = Array.prototype.slice.call(
			document.querySelectorAll('#kb-toc-panel .toc-link'),
		)
		var indicator = document.getElementById('toc-indicator')
		function setActive(id) {
			tocLinks.forEach(function (a) {
				var active = a.getAttribute('href') === '#' + id
				a.classList.toggle('toc-link-active', active)
				if (active && indicator) {
					var li = a.parentElement
					indicator.style.top = li.offsetTop + 'px'
					indicator.style.height = li.offsetHeight + 'px'
				}
			})
		}
		if (!tocLinks.length) return
		setActive(tocLinks[0].getAttribute('href').slice(1))
		tocObserver = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) setActive(entry.target.id)
				})
			},
			{ rootMargin: '0px 0px -70% 0px', threshold: 0 },
		)
		tocLinks.forEach(function (a) {
			var id = a.getAttribute('href').slice(1)
			var el = document.getElementById(id)
			if (el) tocObserver.observe(el)
		})
	}

	function afterContentSwap() {
		bindToc()
		requestAnimationFrame(function () {
			if (typeof window.__runMermaid === 'function') {
				Promise.resolve(window.__runMermaid()).catch(function () {})
			}
		})
	}

	function applyPartial(data, push, opts) {
		opts = opts || {}
		currentId = data.businessId
		cfg.businessId = data.businessId
		document.title = data.pageTitle
		if (articleEl) articleEl.innerHTML = data.bodyHtml || ''
		if (tocPanel) tocPanel.innerHTML = data.tocHtml || ''
		if (breadcrumbEl) breadcrumbEl.innerHTML = data.breadcrumbHtml || ''
		if (langSwitch) {
			var zh = langSwitch.querySelector('[data-lang="zh"]')
			var en = langSwitch.querySelector('[data-lang="en"]')
			if (zh) zh.setAttribute('href', data.zhHref)
			if (en) en.setAttribute('href', data.enHref)
		}
		ensureExpanded(data.expandedKeys || [])
		setSelected(data.businessId)
		afterContentSwap()
		if (opts.hash) {
			requestAnimationFrame(function () {
				scrollToHash(opts.hash)
			})
		} else {
			if (mainEl) mainEl.scrollTop = 0
			window.scrollTo(0, 0)
		}
		if (push) {
			history.pushState(
				{ businessId: data.businessId, hash: opts.hash || '' },
				data.pageTitle,
				articleUrl(data.businessId, { hash: opts.hash || '' }),
			)
		}
	}

	function fetchPartial(businessId, signal) {
		var key = cacheKey(businessId)
		if (partialCache.has(key)) {
			return Promise.resolve(partialCache.get(key))
		}
		return fetch(articleUrl(businessId, { partial: true }), {
			headers: { Accept: 'application/json' },
			signal: signal,
		}).then(function (res) {
			if (!res.ok) throw new Error('HTTP ' + res.status)
			return res.json()
		}).then(function (data) {
			partialCache.set(cacheKey(businessId), data)
			return data
		})
	}

	function navigateTo(businessId, opts) {
		opts = opts || {}
		if (!businessId) return Promise.resolve()
		var hash = opts.hash || ''
		if (businessId === currentId && !opts.force) {
			if (hash) {
				if (opts.push !== false) {
					history.pushState(
						{ businessId: businessId, hash: hash },
						document.title,
						articleUrl(businessId, { hash: hash }),
					)
				}
				scrollToHash(hash)
			}
			return Promise.resolve()
		}

		var token = ++navToken
		if (activeAbort) activeAbort.abort()
		activeAbort = typeof AbortController !== 'undefined' ? new AbortController() : null

		// Immediate feedback: selection + URL before network returns.
		currentId = businessId
		cfg.businessId = businessId
		setSelected(businessId)
		markPending(businessId)
		if (opts.push !== false) {
			history.pushState(
				{ businessId: businessId, hash: hash },
				document.title,
				articleUrl(businessId, { hash: hash }),
			)
		}
		if (articleEl) articleEl.classList.add('is-loading')
		if (sidebar) sidebar.classList.remove('open')

		return fetchPartial(businessId, activeAbort && activeAbort.signal)
			.then(function (data) {
				if (token !== navToken) return
				applyPartial(data, false, { hash: hash })
			})
			.catch(function (err) {
				if (err && err.name === 'AbortError') return
				if (token !== navToken) return
				window.location.href = articleUrl(businessId, { hash: hash })
			})
			.finally(function () {
				if (token === navToken) {
					clearPending()
					if (articleEl) articleEl.classList.remove('is-loading')
				}
			})
	}

	if (tree) {
		expandAllFolders()
		setSelected(currentId)

		tree.addEventListener('click', function (e) {
			var toggle = e.target.closest('.tree-toggle')
			if (toggle) {
				e.preventDefault()
				e.stopPropagation()
				var folder = toggle.closest('.tree-item')
				if (folder) folder.classList.toggle('collapsed')
				return
			}
			var link = e.target.closest('a.tree-label')
			if (!link) return
			e.preventDefault()
			var item = link.closest('.tree-item')
			if (!item) return
			var target =
				item.getAttribute('data-target') || item.getAttribute('data-id')
			if (!target) return
			if (item.getAttribute('data-article') !== '1') {
				item.classList.remove('collapsed')
			}
			navigateTo(target)
		})

		var filter = document.getElementById('tree-filter')
		var filterClear = document.getElementById('filter-clear')
		var filterKbd = document.getElementById('filter-kbd')
		function syncFilterChrome() {
			var hasValue = !!(filter && filter.value)
			if (filterClear) filterClear.hidden = !hasValue
			if (filterKbd) filterKbd.hidden = hasValue
		}
		function applyFilter() {
			if (!filter) return
			var q = (filter.value || '').trim().toLowerCase()
			tree.querySelectorAll('.tree-item').forEach(function (item) {
				item.classList.remove('hidden-by-filter')
			})
			syncFilterChrome()
			if (!q) {
				expandAllFolders()
				return
			}
			tree.querySelectorAll('.tree-item').forEach(function (item) {
				var label = item.querySelector(':scope > .tree-row .tree-label')
				var text = label ? (label.textContent || '').toLowerCase() : ''
				var selfMatch = text.indexOf(q) >= 0
				var childMatch = false
				item.querySelectorAll('.tree-item').forEach(function (child) {
					var cl = child.querySelector(':scope > .tree-row .tree-label')
					if (cl && (cl.textContent || '').toLowerCase().indexOf(q) >= 0) {
						childMatch = true
					}
				})
				if (!selfMatch && !childMatch) item.classList.add('hidden-by-filter')
				if (childMatch || selfMatch) item.classList.remove('collapsed')
			})
		}
		if (filter) {
			filter.addEventListener('input', applyFilter)
			syncFilterChrome()
		}
		if (filterClear && filter) {
			filterClear.addEventListener('click', function () {
				filter.value = ''
				applyFilter()
				filter.focus()
			})
		}
		document.addEventListener('keydown', function (e) {
			if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
			var tag = (e.target && e.target.tagName) || ''
			if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) {
				return
			}
			if (!filter) return
			e.preventDefault()
			filter.focus()
		})
	}

	if (breadcrumbEl) {
		breadcrumbEl.addEventListener('click', function (e) {
			var crumb = e.target.closest('a.crumb[data-business-id]')
			if (!crumb) return
			e.preventDefault()
			navigateTo(crumb.getAttribute('data-business-id'))
		})
	}

	if (articleEl) {
		articleEl.addEventListener('click', function (e) {
			var link = e.target.closest('a[href]')
			if (!link || link.target === '_blank') return
			var href = link.getAttribute('href') || ''
			if (!href || href.charAt(0) === '#') return
			try {
				var url = new URL(href, location.origin)
				if (url.origin !== location.origin) return
				var match = url.pathname.match(/\/knowledge-base\/([^/]+)/)
				if (!match) return
				e.preventDefault()
				var id = decodeURIComponent(match[1])
				navigateTo(id, { hash: url.hash || '' })
			} catch (err) {}
		})
	}

	var toggleSidebar = document.getElementById('toggle-sidebar')
	if (toggleSidebar && sidebar) {
		toggleSidebar.addEventListener('click', function () {
			sidebar.classList.toggle('open')
		})
	}

	;(function setupSidebarResize() {
		var layout = document.getElementById('kb-layout')
		var resizer = document.getElementById('kb-resizer')
		var toggleBtn = document.getElementById('sidebar-toggle')
		if (!layout || !sidebar) return

		var WIDTH_KEY = 'kb-viewer-sidebar-width'
		var COLLAPSED_KEY = 'kb-viewer-sidebar-collapsed'
		var DEFAULT_WIDTH = 280
		var MIN_WIDTH = 200

		function maxWidth() {
			return Math.min(480, Math.floor(window.innerWidth * 0.5))
		}

		function clampWidth(value) {
			var n = Math.round(Number(value) || DEFAULT_WIDTH)
			return Math.max(MIN_WIDTH, Math.min(maxWidth(), n))
		}

		function readStoredWidth() {
			try {
				return clampWidth(localStorage.getItem(WIDTH_KEY) || DEFAULT_WIDTH)
			} catch (err) {
				return DEFAULT_WIDTH
			}
		}

		function saveWidth(width) {
			try {
				localStorage.setItem(WIDTH_KEY, String(width))
			} catch (err) {}
		}

		function readCollapsed() {
			try {
				return localStorage.getItem(COLLAPSED_KEY) === '1'
			} catch (err) {
				return false
			}
		}

		function saveCollapsed(collapsed) {
			try {
				localStorage.setItem(COLLAPSED_KEY, collapsed ? '1' : '0')
			} catch (err) {}
		}

		function applyWidth(width) {
			var w = clampWidth(width)
			layout.style.setProperty('--kb-sidebar-width', w + 'px')
			sidebar.style.flex = '0 0 ' + w + 'px'
			sidebar.style.width = w + 'px'
			sidebar.style.maxWidth = 'none'
			sidebar.style.minWidth = MIN_WIDTH + 'px'
			return w
		}

		function setCollapsed(collapsed) {
			collapsed = !!collapsed
			layout.classList.toggle('sidebar-collapsed', collapsed)
			if (toggleBtn) {
				var collapseLabel = toggleBtn.getAttribute('data-label-collapse') || ''
				var expandLabel = toggleBtn.getAttribute('data-label-expand') || ''
				var label = collapsed ? expandLabel : collapseLabel
				toggleBtn.setAttribute('title', label)
				toggleBtn.setAttribute('aria-label', label)
				var chevronCollapse = toggleBtn.querySelector('.kb-resizer-chevron-collapse')
				var chevronExpand = toggleBtn.querySelector('.kb-resizer-chevron-expand')
				if (chevronCollapse) {
					if (collapsed) chevronCollapse.setAttribute('hidden', '')
					else chevronCollapse.removeAttribute('hidden')
				}
				if (chevronExpand) {
					if (collapsed) chevronExpand.removeAttribute('hidden')
					else chevronExpand.setAttribute('hidden', '')
				}
			}
			saveCollapsed(collapsed)
		}

		var currentWidth = applyWidth(readStoredWidth())
		setCollapsed(readCollapsed())

		if (toggleBtn) {
			toggleBtn.addEventListener('mousedown', function (e) {
				e.stopPropagation()
			})
			toggleBtn.addEventListener('click', function (e) {
				e.preventDefault()
				e.stopPropagation()
				var next = !layout.classList.contains('sidebar-collapsed')
				setCollapsed(next)
				if (!next) currentWidth = applyWidth(currentWidth || readStoredWidth())
			})
		}

		if (!resizer) return

		var dragging = false
		var startX = 0
		var startWidth = 0

		function isDesktop() {
			return !window.matchMedia || window.matchMedia('(min-width: 1024px)').matches
		}

		function onMouseMove(e) {
			if (!dragging) return
			e.preventDefault()
			if (layout.classList.contains('sidebar-collapsed')) {
				setCollapsed(false)
				startWidth = MIN_WIDTH
				startX = e.clientX
			}
			currentWidth = applyWidth(startWidth + (e.clientX - startX))
		}

		function onMouseUp() {
			if (!dragging) return
			dragging = false
			layout.classList.remove('is-resizing')
			document.body.style.cursor = ''
			document.body.style.userSelect = ''
			window.removeEventListener('mousemove', onMouseMove, true)
			window.removeEventListener('mouseup', onMouseUp, true)
			saveWidth(currentWidth)
		}

		resizer.addEventListener('mousedown', function (e) {
			if (!isDesktop()) return
			if (e.button !== 0) return
			if (e.target && e.target.closest && e.target.closest('.kb-resizer-toggle')) {
				return
			}
			e.preventDefault()
			e.stopPropagation()
			dragging = true
			startX = e.clientX
			startWidth = layout.classList.contains('sidebar-collapsed')
				? MIN_WIDTH
				: sidebar.getBoundingClientRect().width || currentWidth
			layout.classList.add('is-resizing')
			document.body.style.cursor = 'col-resize'
			document.body.style.userSelect = 'none'
			window.addEventListener('mousemove', onMouseMove, true)
			window.addEventListener('mouseup', onMouseUp, true)
		})

		resizer.addEventListener('keydown', function (e) {
			var step = e.shiftKey ? 32 : 16
			if (layout.classList.contains('sidebar-collapsed')) return
			if (e.key === 'ArrowLeft') {
				e.preventDefault()
				currentWidth = applyWidth(currentWidth - step)
				saveWidth(currentWidth)
			} else if (e.key === 'ArrowRight') {
				e.preventDefault()
				currentWidth = applyWidth(currentWidth + step)
				saveWidth(currentWidth)
			} else if (e.key === 'Home') {
				e.preventDefault()
				currentWidth = applyWidth(MIN_WIDTH)
				saveWidth(currentWidth)
			} else if (e.key === 'End') {
				e.preventDefault()
				currentWidth = applyWidth(maxWidth())
				saveWidth(currentWidth)
			}
		})

		window.addEventListener('resize', function () {
			if (layout.classList.contains('sidebar-collapsed')) return
			currentWidth = applyWidth(currentWidth)
		})
	})()

	window.addEventListener('popstate', function (e) {
		var id =
			(e.state && e.state.businessId) ||
			(location.pathname.match(/\/knowledge-base\/([^/?#]+)/) || [])[1]
		if (!id) return
		id = decodeURIComponent(id)
		var hash =
			(e.state && e.state.hash) || location.hash || ''
		navigateTo(id, { push: false, hash: hash })
	})

	var initialHash = location.hash || ''
	history.replaceState(
		{ businessId: currentId, hash: initialHash },
		document.title,
		articleUrl(currentId, { hash: initialHash }),
	)
	afterContentSwap()
	if (initialHash) {
		requestAnimationFrame(function () {
			scrollToHash(initialHash)
		})
	}

	;(function liveReload() {
		var retryMs = 1500
		function connect() {
			var es = new EventSource('/viewer-live')
			es.onmessage = function (ev) {
				try {
					var data = JSON.parse(ev.data || '{}')
					if (contentVersion === null) {
						contentVersion = data.version
						return
					}
					if (data.version !== contentVersion) {
						partialCache.clear()
						es.close()
						window.location.reload()
					}
				} catch (err) {}
			}
			es.onerror = function () {
				es.close()
				setTimeout(connect, retryMs)
			}
		}
		connect()
	})()
})()
