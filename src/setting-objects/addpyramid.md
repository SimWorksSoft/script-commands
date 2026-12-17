---
title: addpyramid
description: Adds a pyramid structure to the simulation environment according to the current view plane in the composite viewer window. For example, if the current view...
keywords: addpyramid,Setting Objects,对象设置
businessId: Script-Commands_addpyramid
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addpyramid

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a pyramid structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addpyramid` function will constitute a pyramid whose bottom is perpendicular to Y axis.

**Syntax**
|Code|Function|
|:---|:---|
|`addpyramid;`|Adds a pyramid structure to the simulation environment according to the current view plane in the composite viewer window.|
|`addpyramid(x_pos, y_pos, z_pos);`|Adds a pyramid structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment according to the current view plane in the composite viewer window.|

**Example**
Switch to ZX view. Create a pyramid, then set its top dimension, bottom dimension and height(y span).

```msf
addpyramid;

# set top and bottom dimension
set('name', 'new_pyramid');
set('top z span', 1e-6);    # unit: m
set('top x span', 1.2e-6);
set('bottom z span', 2e-6);
set('bottom x span', 2.4e-6);

# set height
set('y span', 2.7e-6);

```

**See also**
[`set`](set.md), [`addcone`](addcone.md)
