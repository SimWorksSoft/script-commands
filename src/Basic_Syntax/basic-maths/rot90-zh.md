---
title: rot90
description: 介绍基础数学中 `rot90` 命令的用途、语法和示例。
keywords: rot90,Basic Maths,基础数学
businessId: Script-Commands_rot90
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rot90

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
`B = rot90(A)` 将矩阵 A 逆时针旋转 90 度。

如果 A 是 N 维数组，`rot90(A)` 在第一维和第二维构成的平面内旋转，`rot90(A,K)` 将 A 旋转 K * 90 度，其中 K = +-1, +-2, ...

**语法**

|代码|	功能|
|:---|:---|
|`B = rot90(A)`|将数组 *A* 旋转 90 度。|
|`B = rot90(A, K)`|返回将 *A* 旋转 K * 90 度后的数组 *B*。|

**另见**
[`flip`](flip-zh.md)
