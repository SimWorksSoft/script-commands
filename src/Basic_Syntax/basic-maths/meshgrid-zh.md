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
**描述** 
在二维或三维空间中生成矩形网格。

**语法**
|代码| 功能|
|:---|:---|
|`[X1,X2] = meshgrid(x1,x2)`|使用向量 *x1, x2* 生成二维矩形网格。|
|`[X1,X2,X3] = meshgrid(x1,x2,x3)`|使用向量 *x1, x2, x3* 生成三维矩形网格。|

**另见** 
[`ndgrid`](ndgrid-zh.md)
