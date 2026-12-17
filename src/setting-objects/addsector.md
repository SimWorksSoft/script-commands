---
title: addsector
description: Adds a sector structure which can be seen as part of a circle structure to the simulation environment according to the current view plane in the composite...
keywords: addsector,Setting Objects,对象设置
businessId: Script-Commands_addsector
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsector

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a sector structure which can be seen as part of a circle structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addsector` function will constitute a sector in ZX plane and extrude it along the y direction.

**Syntax**
|Code|Function|
|:---|:---|
|`addsector;`|Adds a sector structure to the simulation environment according to the current view plane in the composite viewer window.|
|`addsector(x_pos, y_pos, z_pos);`|Adds a sector structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment according to the current view plane in the composite viewer window.|

**Example**
Create a sector structure, then set its radius, start angle, and angle span.
```msf
addsector;
set('radius', 1e-6);   # unit: m
set('start angle', 0); # unit: degree
set('span angle', 90);

```
**See also**
[`set`](set.md), [`addcircle`](addcircle.md)
