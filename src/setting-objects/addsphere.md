---
title: addsphere
description: Adds a sphere structure to the simulation environment.
keywords: addsphere,Setting Objects,对象设置
businessId: Script-Commands_addsphere
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsphere

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a sphere structure to the simulation environment.

**Syntax**
|Code|Function|
|:---|:---|
|`addsphere;`|Adds a sphere structure to the simulation environment.|
|`addsphere(x_pos, y_pos, z_pos);`|Adds a sphere structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment according to the current view plane in the composite viewer window.|

**Example**
Example 1: Create a sphere, then set its radius (m).
```msf
addsphere;
set('radius', 2e-6); # unit: m
```
Example 2: Create an ellipsoidal sphere with different radius in x, y, z direction.
```msf
addsphere;
set('make ellipse', 1);
set('radius', 1e-6);    # unit: m
set('radius 2', 2e-6);
set('radius 3', 3e-6);
```

**See also**
[`set`](set.md), [`addcircle`](addcircle.md)
