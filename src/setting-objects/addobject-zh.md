---
title: addobject
description: 介绍对象设置中 `addobject` 命令的用途、语法和示例。
keywords: addobject,Setting Objects,对象设置
businessId: Script-Commands_addobject
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addobject

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**

将软件内置对象库中的任意对象添加到当前场景中。不带参数调用时，返回对象树中所有可用对象和分析组的完整列表。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `a = addobject;` | 返回一个元胞数组 `a`，包含对象库（对象树）中所有可用对象和分析组的名称。 |
| `addobject('script_id');` | 将对象库中由 *script_id* 标识的对象添加到当前场景中。该形式不返回任何数据。 |

**另见**
[`addrect`](addrect-zh.md)
