---
title: cross
description: 介绍基础数学中 `cross` 命令的用途、语法和示例。
keywords: cross,Basic Maths,基础数学
businessId: Script-Commands_cross
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cross

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Computes the vector cross product.

**Syntax**
|Code| Function |
|:---|:---|
|`out = cross(A, B);`|Computes the vector cross product of vector A and B(two 3-by-1 matrices). If A and B are matrices, they must be 3 \* n matrices, the `cross` function will calculate the cross product between A(:, m) and B(:, m).|

**See also**
[`dot`](dot-zh.md)
