---
title: setnamed
description: 介绍对象设置中 `setnamed` 命令的用途、语法和示例。
keywords: setnamed,Setting Objects,对象设置
businessId: Script-Commands_setnamed
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setnamed

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置指定名称对象的属性。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `setnamed('object_name')` | 列出指定对象所有可修改的属性。 |
| `setnamed('object_name', 'property_name', value);` | 将对象 *'object_name'* 的属性 *'property_name'* 设为 *value*。 |
| `setnamed('group_name::name', 'property_name', value)` | 将位于 FDTD 或名为 *'group_name'* 的组中对象 *'object_name'* 的属性 *'property_name'* 设为 *value*。 |

**示例**

将名为 `'new_rectangle'` 的对象的 `'x span'` 属性设为 `5e-6`（m）。
```msf
setnamed('new_rectangle', 'x span', 5e-6); # unit: m
```

禁用 FDTD 中名为 `'T'` 的 FDFP 监视器的 `'base on source setting'` 选项。
```msf
setnamed('FDTD::T', 'base on source setting', 0);
```

**另见**
[`set`](set-zh.md), [`select`](select-zh.md)
