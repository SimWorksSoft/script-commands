---
title: addcircle
description: Adds a circle structure to the simulation environment according to the current view plane in the composite viewer window. For example, if the current view...
keywords: addcircle,Setting Objects,对象设置
businessId: Script-Commands_addcircle
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addcircle

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a circle structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addcircle` function will constitute a circle in ZX plane and extrude it along the y direction.

**Syntax**
|Code|Function |
|:---|:---|
|`addcircle;`|Adds a circle structure to the simulation environment according to the current view plane in the composite viewer window.|
|`addcircle(x_pos, y_pos, z_pos);`|Adds a circle structure to the simulation environment with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) according to the current view plane in the composite viewer window.|

**Example**
Create a circle structure, then set its radius to 1 um.
```msf
addcircle;
set('radius', 1e-6); # set radius to 1 um

```
**See also**
[`set`](set.md), [`addellipse`](addellipse.md)
