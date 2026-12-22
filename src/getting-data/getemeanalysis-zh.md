---
title: getemeanalysis
description: 介绍数据获取中 `getemeanalysis` 命令的用途、语法和示例。
keywords: getemeanalysis,Getting Data,数据获取
businessId: Script-Commands_getemeanalysis
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getemeanalysis

[`EME`](https://simworks.net/solver/EME)
**描述**

从 EME 分析窗口获取当前参数设置或结果。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `getemeanalysis('parameter');` | 返回指定参数的值（例如 'energy conservation'、'tolerance'）。 |

**示例**

```msf
energy_parameter = getemeanalysis('energy conservation');
```

**另见**
[`get`](get-zh.md)
