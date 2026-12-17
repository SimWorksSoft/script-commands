---
title: addrect
description: Adds a rectangle structure to the simulation environment.
keywords: addrect,Setting Objects,对象设置
businessId: Script-Commands_addrect
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addrect

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a rectangle structure to the simulation environment.

**Syntax**
|Code|Function|
|:---|:---|
|`addrect;`|Adds a rectangle structure to the simulation environment.|
|`addrect(x_pos, y_pos, z_pos);`|Adds a rectangle structure to the simulation environment with designated center position *x_pos*, *y_pos*, and *z_pos*(unit: m).|

**Example**
The following script creates a rectangle structure with designated dimension and material at specified position.

```msf
addrect;                          # add a rectangle to the simulation environment
set("name", "new_rectangle");     # set the name of rectangle

# set the dimension and center position of rectangle
set("x", 0);          # unit: m
set("x span", 6e-6);
set("y", 1e-6);
set("y span", 2e-6);
set("z", 0);
set("z span", 3e-6);

# set the material of rectangle
set("material", "Ag (Silver) - CRC");  
```

**See also**
[`set`](set.md), [`add2drect`](add2drect.md)
