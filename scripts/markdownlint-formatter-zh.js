// @ts-check
'use strict'

/**
 * 规则中文说明：尽量写清「是什么问题」和「应如何修改」。
 * @type {Record<string, string>}
 */
const ruleDescriptionsZh = {
	MD001: '标题级别跳级了；请按 #、##、### 逐级增加，不要从一级直接跳到三级',
	MD003: '同一文档内标题写法不统一；请统一使用 # 标题，或统一使用 === / --- 下划线标题',
	MD004: '无序列表符号不统一；请统一使用 -、* 或 + 中的一种',
	MD005: '同一层级列表项缩进不一致；请让同级列表项左侧空格数相同',
	MD007: '无序列表缩进不符合规范；请按约定的空格数缩进子列表',
	MD009: '行尾有多余空格；请删掉行末空格（允许行末保留 0 个或恰好 2 个空格用于硬换行）',
	MD010: '使用了 Tab 制表符；请改成空格缩进',
	MD011: '链接写法反了；正确格式为 [显示文字](网址)，不要写成 (显示文字)[网址]',
	MD012: '连续空行过多；正文中间最多保留 1 个空行，请删掉多余空行',
	MD013: '单行文字过长；请适当换行，或确认是否需要放宽行宽限制',
	MD014: '命令示例前的 $ 提示符多余；示例代码里一般不必写 $',
	MD018: '标题 # 号后面少了空格；请写成「## 标题」，不要写成「##标题」',
	MD019: '标题 # 号后面空格过多；# 与标题文字之间只保留 1 个空格',
	MD020: '闭合式标题两侧空格不足；请在文字与两侧 # 之间各留空格',
	MD021: '闭合式标题两侧空格过多；请减少多余空格',
	MD022: '标题上下缺少空行；标题与前后正文之间请各空出 1 行',
	MD023: '标题行前面有缩进；标题应从行首开始，不要前面加空格或 Tab',
	MD024: '出现了重复的同级标题；请改成不同标题，或确认是否有意重复',
	MD025: '文档里有多个一级标题；一篇文档通常只保留一个 # 一级标题',
	MD026: '标题末尾带了标点；请去掉标题结尾的句号、冒号等标点',
	MD027: '引用标记 > 后面空格过多；> 后通常只保留 1 个空格',
	MD028: '引用块中间插入了空行；连续引用请保持紧凑，或明确分段',
	MD029: '有序列表序号不符合约定；请按规则使用 1/1/1（每项都写 1.）或 1/2/3（递增编号）',
	MD030: '列表符号后面空格数不对；-、*、1. 等标记后请只留 1 个空格',
	MD031: '代码块上下缺少空行；``` 代码块与前后正文之间请各空出 1 行',
	MD032: '列表上下缺少空行；列表与前后正文之间请各空出 1 行',
	MD033: '使用了内联 HTML；如无必要请改用 Markdown 语法',
	MD034: '直接写了裸网址；请改成 [说明文字](https://...) 形式的链接',
	MD035: '分割线写法不统一；请统一使用 --- 或 *** 等同一种形式',
	MD036: '仅用加粗或斜体充当标题；请改成真正的 # 标题',
	MD037: '强调标记内侧有多余空格；请写成 *文字* / **文字**，不要写成 * 文字 *',
	MD038: '行内代码反引号内侧有多余空格；请写成 `code`，不要写成 ` code `',
	MD039: '链接文字两侧有多余空格；请写成 [文字](网址)，方括号内不要多空格',
	MD040: '代码块未标注语言；请写成 ```python、```bash 等形式，便于高亮',
	MD041: '文档开头不是一级标题；建议文件第一行正文使用 # 标题',
	MD042: '链接地址为空；请补全 [文字](网址) 中的网址，或删掉无效链接',
	MD043: '标题结构与约定不符；请按要求的标题层级与名称调整',
	MD044: '专有名词大小写不正确；请按约定写法修改',
	MD045: '图片缺少替代文字；请写成 ![简要说明](图片地址)，不要写成 ![](地址)',
	MD046: '代码块样式不统一；请统一使用围栏代码块 ``` 或缩进代码块',
	MD047: '文件末尾换行不符合规范；文件最后应恰好有 1 个换行符结尾',
	MD048: '代码围栏符号不统一；请统一使用 ``` 或 ~~~',
	MD049: '斜体标记符号不统一；请统一使用 *斜体* 或 _斜体_ 中的一种',
	MD050: '加粗标记符号不统一；请统一使用 **加粗** 或 __加粗__ 中的一种',
	MD051: '页内锚点链接无效；请检查 #章节名 是否对应真实标题',
	MD052: '引用式链接/图片的标签未定义；请补全对应的 [标签]: 网址 定义',
	MD053: '定义了但未使用的链接标签；请删掉多余定义，或在正文中引用',
	MD054: '链接或图片写法不统一；请统一使用同一种 Markdown 链接语法',
	MD055: '表格竖线 | 写法不符合约定；请检查表头与分隔行格式',
	MD056: '表格这一行列数与表头不一致；请补齐或删减单元格，使每行列数相同',
	MD058: '表格上下缺少空行；表格与前后正文之间请各空出 1 行',
}

/**
 * @param {string} ruleId
 * @param {string} detail
 */
function translateErrorDetail(ruleId, detail) {
	if (!detail) return ''

	let text = detail
		.replace(/Too few cells, row will be missing data/gi, '单元格偏少，该行会缺数据')
		.replace(/Too many cells, row will be truncated\/wrapped/gi, '单元格偏多，该行可能被截断')
		.replace(/Expected:/gi, '需要')
		.replace(/Actual:/gi, '当前为')
		.replace(/Style:/gi, '编号样式为')
		.replace(/Column:/gi, '出错列')
		.replace(/\basterisk\b/gi, '星号 *')
		.replace(/\bunderscore\b/gi, '下划线 _')
		.replace(/\bor\b/gi, '或')

	// 「需要 1; 当前为 0; 下方」→ 更口语
	text = text
		.replace(/;\s*/g, '，')
		.replace(/下方/g, '问题在标题下方')
		.replace(/上方/g, '问题在标题上方')

	if (ruleId === 'MD022') {
		const need = detail.match(/Expected:\s*(\d+)/i)
		const actual = detail.match(/Actual:\s*(\d+)/i)
		const side = /Below/i.test(detail)
			? '下方'
			: /Above/i.test(detail)
				? '上方'
				: ''
		if (need && actual && side) {
			return `标题${side}应空出 ${need[1]} 行，当前只有 ${actual[1]} 行`
		}
	}

	if (ruleId === 'MD009') {
		const need = detail.match(/Expected:\s*([^;]+)/i)
		const actual = detail.match(/Actual:\s*(\d+)/i)
		if (need && actual) {
			return `行末空格数应为 ${need[1]
				.replace(/\bor\b/gi, '或')
				.trim()} 个，当前有 ${actual[1]} 个`
		}
	}

	if (ruleId === 'MD012') {
		const need = detail.match(/Expected:\s*(\d+)/i)
		const actual = detail.match(/Actual:\s*(\d+)/i)
		if (need && actual) {
			return `连续空行最多 ${need[1]} 行，这里有 ${actual[1]} 行`
		}
	}

	if (ruleId === 'MD029') {
		const need = detail.match(/Expected:\s*(\d+)/i)
		const actual = detail.match(/Actual:\s*(\d+)/i)
		const style = detail.match(/Style:\s*([^\]]+)/i)
		if (need && actual) {
			const styleText = style
				? `；当前约定编号样式为 ${style[1].trim()}`
				: ''
			return `这一项序号应为 ${need[1]}，写成了 ${actual[1]}${styleText}`
		}
	}

	if (ruleId === 'MD030') {
		const need = detail.match(/Expected:\s*(\d+)/i)
		const actual = detail.match(/Actual:\s*(\d+)/i)
		if (need && actual) {
			return `列表标记后应有 ${need[1]} 个空格，当前有 ${actual[1]} 个`
		}
	}

	if (ruleId === 'MD049' || ruleId === 'MD050') {
		const need = detail.match(/Expected:\s*([^;]+)/i)
		const actual = detail.match(/Actual:\s*(.+)$/i)
		if (need && actual) {
			const map = (v) =>
				/asterisk/i.test(v)
					? '星号 *'
					: /underscore/i.test(v)
						? '下划线 _'
						: v.trim()
			return `应统一使用 ${map(need[1])}，这里用了 ${map(actual[1])}`
		}
	}

	if (ruleId === 'MD056') {
		const need = detail.match(/Expected:\s*(\d+)/i)
		const actual = detail.match(/Actual:\s*(\d+)/i)
		if (need && actual) {
			const extra = /Too few/i.test(detail)
				? '，单元格不够会缺内容'
				: /Too many/i.test(detail)
					? '，单元格过多可能被截断'
					: ''
			return `这一行应有 ${need[1]} 列，实际有 ${actual[1]} 列${extra}`
		}
	}

	if (ruleId === 'MD010') {
		const col = detail.match(/Column:\s*(\d+)/i)
		if (col) return `Tab 出现在第 ${col[1]} 列附近`
	}

	return text
}

/**
 * @param {string} context
 */
function shortenContext(context) {
	if (!context) return ''
	const oneLine = String(context).replace(/\s+/g, ' ').trim()
	if (oneLine.length <= 48) return oneLine
	return `${oneLine.slice(0, 48)}...`
}

/**
 * @param {{ results: any[], logError: Function, logMessage: Function }} options
 */
const outputFormatter = (options) => {
	const { results, logError, logMessage } = options
	const fileSet = new Set(results.map((item) => item.fileName))

	if (!results.length) {
		logMessage('检查完成：未发现 Markdown 规范问题。')
		return Promise.resolve()
	}

	logMessage(`检查完成：共 ${fileSet.size} 个文件存在问题，合计 ${results.length} 处。`)
	logMessage('说明：每条依次为「文件:行号:列号 规则编号 问题说明 [修改提示] [原文片段]」。')

	for (const errorInfo of results) {
		const {
			fileName,
			lineNumber,
			ruleNames,
			ruleDescription,
			errorDetail,
			errorContext,
			errorRange,
		} = errorInfo
		const ruleId = ruleNames[0]
		const ruleName = ruleNames.join('/')
		const descriptionZh =
			ruleDescriptionsZh[ruleId] || ruleDescription || ruleId
		const detailZh = translateErrorDetail(ruleId, errorDetail || '')
		const contextZh = shortenContext(errorContext || '')
		const description =
			descriptionZh +
			(detailZh ? `；${detailZh}` : '') +
			(contextZh ? `；原文：「${contextZh}」` : '')
		const column = (errorRange && errorRange[0]) || 0
		const columnText = column ? `:${column}` : ''
		logError(
			`${fileName}:${lineNumber}${columnText} ${ruleName} ${description}`,
		)
	}

	return Promise.resolve()
}

module.exports = outputFormatter
