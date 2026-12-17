---
title: addellipsering
description: 介绍对象设置中 `addellipsering` 命令的用途、语法和示例。
keywords: addellipsering,Setting Objects,对象设置
businessId: Script-Commands_addellipsering
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addellipsering

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds an elliptic ring structure to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addellipsering` function will constitute an elliptic ring in ZX plane and extrude it along the y direction.

**Syntax**
|Code|Function|
|:---|:---|
|`addellipsering;`|Adds an elliptic ring structure to the simulation environment according to the current view plane in the composite viewer window.|
|`addellipsering(x_pos, y_pos, z_pos);`|Adds an elliptic ring structure with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment according to the current view plane in the composite viewer window.|

**Example**
Create an elliptic ring, then set its radius (m), radius 2 (m) and width (m).

```msf
addellipsering;
set('radius', 2e-6);    # unit: m
set('radius 2', 1e-6);
set('width', 8e-7);
```

**See also**
[`set`](set-zh.md), [`addcirclering`](addcirclering-zh.md)
