---
title: add2drect
description: Adds a 2D rectangle into the simulation environment according to the current view plane in the composite viewer window. For example, if the current view plane...
keywords: add2drect,Setting Objects,对象设置
businessId: Script-Commands_add2drect
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# add2drect

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a 2D rectangle into the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane in composite window is ZX plane, `add2drect` function will add a 2D rectangle parallel to the ZX plane.

**Syntax**
|Code|Function|
|:---|:---|
|`add2drect;`|Adds a 2D rectangle into the simulation environment according to the current view plane in the composite viewer window.|
|`add2drect(x_pos, y_pos, z_pos);`|Adds a 2D rectangle with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`addrect`](addrect.md)
