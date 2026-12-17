---
title: add2dpolygon
description: Adds a 2D polygon into the simulation environment according to the current view plane in the composite viewer window. For example, if the current view plane in...
keywords: add2dpolygon,Setting Objects,对象设置
businessId: Script-Commands_add2dpolygon
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# add2dpolygon

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a 2D polygon into the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane in composite window is ZX plane, `add2dpolygon` function will add a 2D polygon parallel to the ZX plane.

**Syntax**
|Code|Function|
|:---|:---|
|`add2dpolygon;`|Adds a 2D polygon into the simulation environment according to the current view plane in the composite viewer window.|
|`add2dpolygon(x_pos, y_pos, z_pos);`|Adds a 2D polygon with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`addpoly`](addpoly.md)
