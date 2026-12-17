---
title: addtriangle
description: 介绍对象设置中 `addtriangle` 命令的用途、语法和示例。
keywords: addtriangle,Setting Objects,对象设置
businessId: Script-Commands_addtriangle
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addtriangle

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a triangle structure which can be seen as a 3 vertex, triangle shaped polygon to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addtriangle` function will constitute a triangle  in ZX plane using a set of three z, x coordinates called vertices and extrude it along the y direction.

**Syntax**
|Code|Function|
|:---|:---|
|`addtriangle;`|Adds a triangle structure to the simulation environment.|
|`addtriangle(x_pos, y_pos, z_pos);`|Adds a triangle structure to the simulation environment with designated center position *x_pos*, *y_pos*, and *z_pos*(unit: m).|

**Example**
Switch to the ZX view, then run the following script to create a triangle with the specified vertices decided by matrix "trg".

```msf
trg = [1,0;2,2;4,0]*1e-6;  # to store the coordinates of three corners of triangle, unit: m

addtriangle;
set("name", "new_triangle"); 
set("vertices", trg);
set("y span", 6e-6);  # unit: m
```

**See also**
[`set`](set-zh.md), [`addpoly`](addpoly-zh.md)
