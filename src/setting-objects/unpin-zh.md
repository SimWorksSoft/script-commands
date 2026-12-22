---
title: unpin
description: 介绍对象设置中 `unpin` 命令的用途、语法和示例。
keywords: unpin,Setting Objects,对象设置
businessId: Script-Commands_unpin
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# unpin

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
取消固定（解锁）选中的对象。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `unpin;` | 取消固定选中的对象。 |
| `unpin('object_name');` | 取消固定名为 `"object_name"` 的对象。 |

**另见**
[`pin`](pin-zh.md)
