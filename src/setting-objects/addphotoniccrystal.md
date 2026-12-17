---
title: addphotoniccrystal
description: Adds a photonic crystal structure to the simulation environment.
keywords: addphotoniccrystal,Setting Objects,对象设置
businessId: Script-Commands_addphotoniccrystal
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addphotoniccrystal

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)

**Description**
Adds a photonic crystal structure to the simulation environment.

**Syntax**

|Code|Function|
|:---|:---|
|`addphotoniccrystal;`|Adds a photonic crystal structure to the simulation environment. |
|`addphotoniccrystal(x_pos, y_pos, z_pos);`|Adds a photonic crystal structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m). |

**Example**
This example shows how to create a photonic crystal structure with designated properties.

```msf
# switch view plane to ZX plane
switchtoZXview; 

addphotoniccrystal(0, 0, 0);
set('element type', 'ellipse');
set('a', 4e-6); # set lattice constants, unit: m
set('c', 4e-6); 
set('cells x', 4);
set('cells y', 1);
set('cells z', 4);

```

**See also**
[`addstructuregroup`](addstructuregroup.md)
