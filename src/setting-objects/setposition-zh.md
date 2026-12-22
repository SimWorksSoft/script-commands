---
title: setposition
description: 介绍对象设置中 `setposition` 命令的用途、语法和示例。
keywords: setposition,Setting Objects,对象设置
businessId: Script-Commands_setposition
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setposition

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置指定元件的水平和垂直位置。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `setposition("element", x_pos, y_pos);` | 将名为 *element* 的元件位置设置为 *x_pos* 和 *y_pos*（单位：m）。 |

**示例**
将名为 `"coupler_1"` 的元件位置设置为 *x* = 2 μm、*y* = 4 μm。

```msf
setposition("coupler_1", 2e-6, 4e-6);  # unit: m
```

**另见**
[`set`](set-zh.md), [`setexpression`](setexpression-zh.md)
