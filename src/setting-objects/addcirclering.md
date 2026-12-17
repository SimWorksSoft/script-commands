---
title: addcirclering
description: Adds a circular ring structure to the simulation environment according to the current view plane in the composite viewer window. For example, if the current...
keywords: addcirclering,Setting Objects,对象设置
businessId: Script-Commands_addcirclering
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addcirclering

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a circular ring structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addcirclering` function will constitute a circular ring in ZX plane and extrude it along the y direction.

**Syntax**
|Code|Function|
|:---|:---|
|`addcirclering;`|Adds a circular ring structure to the simulation environment according to the current view plane in the composite viewer window.|
|`addcirclering(x_pos, y_pos, z_pos);`|Adds a circular ring structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment according to the current view plane in the composite viewer window.|

**Example**
Create a circular ring, then set its (outer) radius and width.

```msf
addcirclering;
set('radius', 2e-6);  # outer radius (m)
set('width', 1.5e-6); # width (m)
```

**See also**
[`set`](set.md), [`addellipsering`](addellipsering.md)
