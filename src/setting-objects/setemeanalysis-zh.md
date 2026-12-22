---
title: setemeanalysis
description: 介绍对象设置中 `setemeanalysis` 命令的用途、语法和示例。
keywords: setemeanalysis,Setting Objects,设置对象
businessId: Script-Commands_setemeanalysis
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# setemeanalysis

[`EME`](https://simworks.net/solver/EME)

**描述**

设置 EME 分析窗口（EME Analysis Window）的参数，例如扫描类型、波长范围、单元组跨度和能量守恒设置。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `setemeanalysis('parameter', value);` | 将 EME 分析窗口中的指定参数设为给定值。 |

**示例**

```msf
setemeanalysis('start wavelength', 1.1e-6);
setemeanalysis('tolerance 1',0.002);
```

**另见**
[`set`](set-zh.md)
