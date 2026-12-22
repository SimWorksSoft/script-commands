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

**描述**
计算向量的叉积。

**语法**
|代码| 功能 |
|:---|:---|
|`out = cross(A, B);`|计算向量 A 和 B（两个 3×1 矩阵）的叉积。如果 A 和 B 为矩阵，则它们必须为 3 \* n 矩阵，`cross` 函数将计算 A(:, m) 与 B(:, m) 之间的叉积。|

**另见**
[`dot`](dot-zh.md)
