---
title: addlinearwaveguide
description: 介绍对象设置中 `addlinearwaveguide` 命令的用途、语法和示例。
keywords: addlinearwaveguide,Setting Objects,对象设置
businessId: Script-Commands_addlinearwaveguide
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addlinearwaveguide

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a linear waveguide to the simulation environment according to the current view plane in the composite viewer window.

**Syntax**
|Code|Function |
|:---|:---|
|`addlinearwaveguide;`|Adds a linear waveguide to the simulation environment according to the current view plane in the composite viewer window. |
|`addlinearwaveguide(x_pos, y_pos, z_pos);`|Adds a linear waveguide to the simulation environment with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) according to the current view plane in the composite viewer window.|

**See also**
[`addarcwaveguide`](addarcwaveguide-zh.md)
