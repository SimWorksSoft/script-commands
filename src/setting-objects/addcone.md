---
title: addcone
description: Adds a cone structure to the simulation according to the current view plane in the composite viewer window. For example, if the current view plane is ZX plane,...
keywords: addcone,Setting Objects,对象设置
businessId: Script-Commands_addcone
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addcone

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a cone structure to the simulation according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addcone` function will constitute a cone whose bottom is perpendicular to Y axis.

**Syntax**
|Code|Function|
|:---|:---|
|`addcone;`|Adds a cone structure to the simulation environment according to the current view plane in the composite viewer window.|
|`addcone(x_pos, y_pos, z_pos);`|Adds a cone structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment according to the current view plane in the composite viewer window.|

**Example**
Switch to ZX view. Create a cone, then set its top dimension, bottom dimension and height.
```msf
addcone;

# set top and bottom dimension
set('name', 'new_cone');
set('top make ellipse', 1);
set('top radius', 1e-6);       # unit: m
set('top radius 2', 2e-6);
set('bottom make ellipse', 1);
set('bottom radius', 2e-6);
set('bottom radius 2', 4e-6);

# set height
set('y span', 2.7e-6);
```

**See also**
[`set`](set.md), [`addpyramid`](addpyramid.md)
