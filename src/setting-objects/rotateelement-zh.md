---
title: rotateelement
description: 介绍对象设置中 `rotateelement` 命令的用途、语法和示例。
keywords: rotateelement,Setting Objects,对象设置
businessId: Script-Commands_rotateelement
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# rotateelement

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将指定元件顺时针旋转 90 度，等效于原理图编辑器中的旋转（Rotate）按钮。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `rotateelement("element");` | 将名为 *element* 的元件顺时针旋转 90 度。 |

**示例**
旋转名为 *straight waveguide_1* 的元件。

```msf
rotateelement("straight waveguide_1");
```

**另见**
[`flipelement`](flipelement-zh.md)
