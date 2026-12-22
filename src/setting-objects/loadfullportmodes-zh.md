---
title: loadfullportmodes
description: 介绍对象设置中 `loadfullportmodes` 命令的用途、语法和示例。
keywords: loadfullportmodes,Setting Objects,对象设置
businessId: Script-Commands_loadfullportmodes
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# loadfullportmodes

[`FDTD`](https://simworks.net/solver/FDTD) · [`EME`](https://simworks.net/solver/EME)

**描述**
将所有可用的端口×模式（Port×Mode）组合添加到 S 矩阵扫描中，对应 GUI 中的 *Load Full PortModes* 操作。已有行将被替换。如果 `'name'` 不是 S 矩阵扫描，或不存在端口，则会报错。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `loadfullportmodes('name');` | 将所有可用的端口×模式组合添加到 S 矩阵扫描中。 |

**示例**
```msf
addsweep(2);
setsweep('s-matrix sweep', 'name', 'sparams');
loadfullportmodes('sparams');
```

**另见**
[`removeallportmodes`](removeallportmodes-zh.md), [`addsweepparameter`](addsweepparameter-zh.md)
