---
title: addassemblygroup
description: 介绍对象设置中 `addassemblygroup` 命令的用途、语法和示例。
keywords: addassemblygroup,Setting Objects,对象设置
businessId: Script-Commands_addassemblygroup
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addassemblygroup

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**Description**
Adds an assembly group into the simulation environment.

**Syntax**

| Code | Function |
| :--- | :--- |
| `addassemblygroup;` | Adds an assembly group into the simulation environment. |
| `addassemblygroup(x_pos, y_pos, z_pos);` | Adds an assembly group with designated center position (also the origin of the local coordinate system) *x_pos*, *y_pos*, *z_pos* (unit: m) to the simulation environment. |

**See also**
[`addgroup`](addgroup-zh.md), [`addtogroup`](addtogroup-zh.md)
