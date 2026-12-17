---
title: addsidewalllinear
description: 介绍对象设置中 `addsidewalllinear` 命令的用途、语法和示例。
keywords: addsidewalllinear,Setting Objects,对象设置
businessId: Script-Commands_addsidewalllinear
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsidewalllinear

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a linear structure with two sidewalls tilted at a specific angle to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is  ZX plane, `addsidewalllinear` function will constitute a taper structure whose top and bottom are parallel to the ZX plane.  

**Syntax**
|Code|Function |
|:---|:---|
|`addsidewalllinear;`|Adds a linear structure  with two slanted sidewalls to the simulation environment according to the current view plane in the composite viewer window.|
|`addsidewalllinear(x_pos, y_pos, z_pos);`|Adds a linear structure with two slanted sidewalls to the simulation environment according to the current view plane in the composite viewer window and specifies the center positions *x_pos*, *y_pos*, *z_pos*(unit: m).|

**See also**
[`addlinearwaveguide`](addlinearwaveguide-zh.md), [`addlineartaper`](addlineartaper-zh.md)
