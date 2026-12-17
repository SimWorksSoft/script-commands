---
title: addmesh
description: 介绍仿真中 `addmesh` 命令的用途、语法和示例。
keywords: addmesh,Simulation,仿真
businessId: Script-Commands_addmesh
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addmesh

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a mesh into the current simulation project.

**Syntax**
|Code|Function|
|:---|:---|
|`addmesh;`|Adds a mesh into the current simulation project.|
|`addmesh(x_pos, y_pos, z_pos);`|Adds a mesh into the current simulation project. The *x_pos*, *y_pos*, *z_pos*(unit: m) are the center position of the mesh.|

**See also**
[`addfdtd`](addfdtd-zh.md), [`addfde`](addfde-zh.md), [`addfdfd`](addfdfd-zh.md)
