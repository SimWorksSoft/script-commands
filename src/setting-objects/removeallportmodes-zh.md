---
title: removeallportmodes
description: 介绍对象设置中 `removeallportmodes` 命令的用途、语法和示例。
keywords: removeallportmodes,Setting Objects,对象设置
businessId: Script-Commands_removeallportmodes
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removeallportmodes

[`FDTD`](https://simworks.net/solver/FDTD) · [`EME`](https://simworks.net/solver/EME)

**描述**
从 S 矩阵扫描中移除所有端口×模式（Port×Mode）行，对应 GUI 中的 *Remove All PortModes* 操作。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `removeallportmodes('name');` | 从 S 矩阵扫描中移除所有端口×模式行。 |

**示例**
```msf
removeallportmodes('sparams');
```

**另见**
[`loadfullportmodes`](loadfullportmodes-zh.md), [`removesweepparameter`](removesweepparameter-zh.md)
