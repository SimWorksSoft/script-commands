---
title: add2drect
description: 介绍对象设置中 `add2drect` 命令的用途、语法和示例。
keywords: add2drect,Setting Objects,对象设置
businessId: Script-Commands_add2drect
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# add2drect

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a 2D rectangle into the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane in composite window is ZX plane, `add2drect` function will add a 2D rectangle parallel to the ZX plane.

**Syntax**
|Code|Function|
|:---|:---|
|`add2drect;`|Adds a 2D rectangle into the simulation environment according to the current view plane in the composite viewer window.|
|`add2drect(x_pos, y_pos, z_pos);`|Adds a 2D rectangle with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`addrect`](addrect-zh.md)
