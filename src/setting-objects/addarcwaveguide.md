---
title: addarcwaveguide
description: Adds a curved waveguide to the simulation environment according to the current view plane in the composite viewer window. For example, if the current view...
keywords: addarcwaveguide,Setting Objects,对象设置
businessId: Script-Commands_addarcwaveguide
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addarcwaveguide

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a curved waveguide to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addarcwaveguide` function will constitute a partial ring in ZX plane and extrude it along the y direction.

**Syntax**
|Code|Function |
|:---|:---|
|`addarcwaveguide;`|Adds a curved waveguide to the simulation environment according to the current view plane in the composite viewer window.|
|`addarcwaveguide(x_pos, y_pos, z_pos);`|Adds a curved waveguide to the simulation environment with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) according to the current view plane in the composite viewer window.|

**See also**
[`addlinearwaveguide`](addlinearwaveguide.md)
