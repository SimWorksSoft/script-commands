---
title: addstructuregroup
description: 介绍对象设置中 `addstructuregroup` 命令的用途、语法和示例。
keywords: addstructuregroup,Setting Objects,对象设置
businessId: Script-Commands_addstructuregroup
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addstructuregroup

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a structure group into the simulation environment.

**Syntax**
|Code|Function|
|:---|:---|
|`addstructuregroup;`|Adds a structure group into the simulation environment.|
|`addstructuregroup(x_pos, y_pos, z_pos);`|Adds a structure group with designated center position(also the origin of the local coordinate system)  *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`group`](setting-objects-overview-zh.md#group), [`addgroup`](addgroup-zh.md)
