---
title: getresultdata
description: 介绍数据获取中 `getresultdata` 命令的用途、语法和示例。
keywords: getresultdata,Getting Data,数据获取
businessId: Script-Commands_getresultdata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getresultdata

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
从指定元件获取结果数据。与 `getresult` 不同，结果在返回前会被转换为矩阵。

**语法**
|代码|功能|
|:---|:---|
|`getresultdata`|列出当前组作用域及其嵌套元件中所有包含结果的元件名称。名称以字符串形式返回。|
|`getresultdata("element_name")`|列出名为 *element_name* 的元件的所有结果。各结果的层级以 "/" 分隔。名称以字符串形式返回。|
|`getresultdata("element_name", "result_name")`|获取名为 *element_name* 的元件中名为 *result_name* 的结果。结果以矩阵形式返回。|

**示例 1**
列出所有包含结果的元件。

```msf
getresultdata
```
结果：
```msf
val =
Optical Network Analyzer
```

**示例 2**
获取名为 *Optical Network Analyzer* 的元件中名为 *input 1/mode 1/transmission* 的结果。

```msf
T = getresultdata("Optical Network Analyzer", "input 1/mode 1/transmission")
```
结果（此处未列出全部结果）：
```msf
T =
  -0.0598284433 - 0.258910315i
  -0.0222852829 - 0.233997703i
  0.00774287155 - 0.205994552i
   0.0303836879 - 0.176525268i
...
```

**另见**
[`getresult`](getresult-zh.md), [`getdata`](getdata-zh.md)
