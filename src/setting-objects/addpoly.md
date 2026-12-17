---
title: addpoly
description: Adds a polygon structure to the simulation environment according to the current view plane in the composite viewer window. For example, if the current view...
keywords: addpoly,Setting Objects,对象设置
businessId: Script-Commands_addpoly
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addpoly

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a polygon structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addpoly` function will constitute a polygon in ZX plane using a set of z, x coordinates called vertices and extrude it along the y direction.

**Syntax**
|Code|Function|
|:---|:---|
|`addpoly;`|Adds a polygon structure according to the current view plane in the composite window.|
|`addpoly(x_pos, y_pos, z_pos);`|Adds a polygon structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) according to the current view plane in the composite viewer window.|

**Example**
Switch to the ZX view, then run the following script to create a 3D polygon with the specified vertices decided by matrix "vers".

```msf
vers = [0, 2; 2, 4; 4, 3; 2.5, 1] * 1e-6; # unit: m
addpoly;
set("name", "new_polygon");
set("vertices", vers);
set("y span", 3e-6);
```
**See also**
[`set`](set.md), [`add2dpolygon`](add2dpolygon.md)
