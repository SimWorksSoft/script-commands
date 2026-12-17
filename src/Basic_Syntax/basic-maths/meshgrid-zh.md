---
title: meshgrid
description: 介绍基础数学中 `meshgrid` 命令的用途、语法和示例。
keywords: meshgrid,Basic Maths,基础数学
businessId: Script-Commands_meshgrid
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# meshgrid

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description** 
Generates rectangular grid in 2-D or 3-D space.

**Syntax**
|Code| Function|
|:---|:---|
|`[X1,X2] = meshgrid(x1,x2)`|Generates 2D rectangular grid using vectors *x1, x2*. |
|`[X1,X2,X3] = meshgrid(x1,x2,x3)`|Generates 3D rectangular grid using vectors *x1, x2, x3*.|

**See also** 
[`ndgrid`](ndgrid-zh.md)
