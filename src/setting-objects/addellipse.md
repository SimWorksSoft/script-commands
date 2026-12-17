---
title: addellipse
description: Adds an ellipse structure to the simulation environment according to the current view plane in the composite viewer window. For example, if the current view...
keywords: addellipse,Setting Objects,对象设置
businessId: Script-Commands_addellipse
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addellipse

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds an ellipse structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addellipse` function will constitute an ellipse in ZX plane and extrude it along the y direction.

**Syntax**
|Code|Function|
|:---|:---|
|`addellipse;`|Adds an ellipse structure to the simulation environment.|
|`addellipse(x_pos, y_pos, z_pos);`|Adds an ellipse structure to the simulation environment with designated center position *x_pos*, *y_pos*, and *z_pos*(unit: m).|

**Example**

Create an ellipse structure, then set its radius to 1 um and radius 2 to 0.5 um.
```msf
addellipse;              # create ellipse structure
set('radius', 1e-6);     # set radius to 1 um
set('radius 2', 0.5e-6); # set radius 2 to 0.5 um 

```
**See also**
[`set`](set.md), [`addcircle`](addcircle.md)
