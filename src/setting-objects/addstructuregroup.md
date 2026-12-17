---
title: addstructuregroup
description: Adds a structure group into the simulation environment.
keywords: addstructuregroup,Setting Objects,对象设置
businessId: Script-Commands_addstructuregroup
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addstructuregroup

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a structure group into the simulation environment.

**Syntax**
|Code|Function|
|:---|:---|
|`addstructuregroup;`|Adds a structure group into the simulation environment.|
|`addstructuregroup(x_pos, y_pos, z_pos);`|Adds a structure group with designated center position(also the origin of the local coordinate system) *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`group`](setting-objects-overview.md#group), [`addgroup`](addgroup.md)
