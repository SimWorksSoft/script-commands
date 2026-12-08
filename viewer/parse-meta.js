/**
 * Frontmatter parser aligned with doc-git-actions utils.parseMetaData.
 * Difference: returns an error instead of process.exit(1) on bad meta.
 */

const metaReg = /^(?:\-\-\-(?:\r?\n)+)(?<meta>.*?)(?:\-\-\-(?:\r?\n)+)/s

/**
 * @param {string} mdStr
 * @returns {{ metaData: Record<string, any>, mdContent: string } | { error: string }}
 */
function parseMetaData(mdStr) {
	const source = String(mdStr || '').replace(/^\uFEFF/, '')
	const result = source.match(metaReg)
	if (!result?.groups?.meta) {
		return { error: 'Meta Data Does Not Exit' }
	}

	const metaData = {}
	const lines = result.groups.meta.split(/\r?\n/).filter(Boolean)
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i]
		const relatedMatch = line.match(/^relatedLinks:\s*(.*)$/)
		if (relatedMatch) {
			const inline = relatedMatch[1].trim()
			if (inline.startsWith('[')) {
				try {
					metaData.relatedLinks = JSON.parse(inline)
				} catch (e) {
					metaData.relatedLinks = []
				}
			} else {
				const links = []
				let current = null
				while (i + 1 < lines.length) {
					const next = lines[i + 1]
					const nameMatch = next.match(/^\s*-\s*name:\s*(.+)$/)
					const urlMatch = next.match(/^\s+url:\s*(.+)$/)
					const nextKey = next.match(/^[A-Za-z0-9_]+:/)
					if (nameMatch) {
						if (current) links.push(current)
						current = { name: nameMatch[1].trim(), url: '' }
						i++
					} else if (urlMatch && current) {
						current.url = urlMatch[1].trim()
						i++
					} else if (nextKey && !/^\s/.test(next)) {
						break
					} else if (/^\s+name:\s*(.+)$/.test(next) && current) {
						current.name = next.match(/^\s+name:\s*(.+)$/)[1].trim()
						i++
					} else {
						break
					}
				}
				if (current) links.push(current)
				metaData.relatedLinks = links.filter((l) => l.name && l.url)
			}
			continue
		}
		const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
		if (kv) {
			metaData[kv[1]] = (kv[2] || '').trim()
		}
	}
	const mdContent = source.replace(metaReg, '')

	return {
		metaData,
		mdContent,
	}
}

module.exports = {
	parseMetaData,
	metaReg,
}
