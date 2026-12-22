---
title: getresult
description: 介绍数据获取中 `getresult` 命令的用途、语法和示例。
keywords: getresult,Getting Data,数据获取
businessId: Script-Commands_getresult
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getresult

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
从指定元件获取结果数据。不带参数调用时，列出包含结果的元件；传入元件名称调用时，列出该元件的结果；同时传入结果名称时，以其原始结构返回结果本身：数据集仍为数据集，矩阵仍为矩阵。

**语法**
|代码|功能|
|:---|:---|
|`getresult`|列出当前组作用域及其嵌套元件中所有包含结果的元件名称。名称以字符串形式返回。|
|`getresult("element_name")`|列出名为 *element_name* 的元件的所有结果。各结果的层级以 "/" 分隔。名称以字符串形式返回。|
|`getresult("element_name", "result_name")`|获取名为 *element_name* 的元件中名为 *result_name* 的结果。结果以其原始结构返回：数据集仍为数据集，矩阵仍为矩阵。|

**示例 1**
列出所有包含结果的元件。

```msf
getresult
```
结果：
```msf
val =
Optical Network Analyzer
```

**示例 2**
获取名为 *Optical Network Analyzer* 的元件中名为 *input 1/mode 1/transmission* 的结果。

```msf
T = getresult("Optical Network Analyzer", "input 1/mode 1/transmission")
```
结果：
```msf
T =
TE transmission vs frequency/wavelength
```

**另见**
[`getdata`](getdata-zh.md), [`getresultdata`](getresultdata-zh.md)
