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

**描述**

在当前仿真工程中添加一个网格。

**语法**

|代码|功能|
|:---|:---|
|`addmesh;`|在当前仿真工程中添加一个网格。|
|`addmesh(x_pos, y_pos, z_pos);`|在当前仿真工程中添加一个网格。*x_pos*、*y_pos*、*z_pos*（单位：m）为网格的中心位置。|

**另见**

[`addfdtd`](addfdtd-zh.md), [`addfde`](addfde-zh.md), [`addfdfd`](addfdfd-zh.md)
