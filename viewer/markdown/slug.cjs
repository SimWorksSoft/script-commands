/**
 * Copied from Web-Official-1 app/utils/index.ts + toc.ts (slug/toc helpers).
 */

function titleToAnchorFilter(str) {
	let slug = String(str || '')
		.toLowerCase()
		.replace(/\s+/g, '-')
		.replace(/\./g, '-')
		.replace(/[^\p{L}\p{N}_-]+/gu, '')
		.replace(/-+/g, '-')
		.replace(/^-|-$/g, '')
	if (/^\d/.test(slug)) {
		slug = 'a-' + slug
	}
	if (!slug) {
		slug = 'heading'
	}
	return slug
}

function cleanMarkdownTitle(title) {
	return String(title || '')
		.replace(/\*\*(.*?)\*\*/g, '$1')
		.replace(/\*(.*?)\*/g, '$1')
		.replace(/__(.*?)__/g, '$1')
		.replace(/_(.*?)_/g, '$1')
		.replace(/~~(.*?)~~/g, '$1')
		.replace(/`(.*?)`/g, '$1')
		.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
		.replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
		.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
		.replace(/!\[([^\]]*)\]\[[^\]]*\]/g, '$1')
		.replace(/<[^>]+>/g, '')
		.trim()
}

function extractTocFromMarkdown(markdown, levels) {
	if (!String(markdown || '').trim()) return []

	try {
		const idCounts = {}
		const generateUniqueId = (baseId) => {
			if (idCounts[baseId] !== undefined) {
				return `${baseId}-${++idCounts[baseId]}`
			}
			idCounts[baseId] = 0
			return baseId
		}

		const cleanMarkdown = String(markdown)
			.replace(/```[\s\S]*?```/g, '')
			.replace(/<!--[\s\S]*?-->/g, '')

		const headingRegex = /^(#{1,6})\s+([^\n#]+?)(?:\s+#*)?$/gm
		const tocItems = []
		let match

		while ((match = headingRegex.exec(cleanMarkdown)) !== null) {
			const [, hashes, rawTitle] = match
			if (hashes && rawTitle) {
				const level = hashes.length
				let title = rawTitle.trim()
				title = cleanMarkdownTitle(title)
				if (title) {
					const id = titleToAnchorFilter(title)
					tocItems.push({
						id,
						title,
						level,
						uniqueId: generateUniqueId(id),
					})
				}
			}
		}
		return tocItems.filter((item) => levels.includes(item.level))
	} catch (error) {
		console.error('解析 Markdown 目录失败:', error)
		return []
	}
}

module.exports = {
	titleToAnchorFilter,
	cleanMarkdownTitle,
	extractTocFromMarkdown,
}
