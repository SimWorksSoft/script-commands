---
title: pinv
description: 介绍矩阵运算中 `pinv` 命令的用途、语法和示例。
keywords: pinv,Matrix Calculations,矩阵运算
businessId: Script-Commands_pinv
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# pinv

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算 Moore-Penrose 伪逆。

**语法**
|代码|功能|
|:---|:---|
|`pinv(A);`|计算 Moore-Penrose 伪逆。|
|`pinv(A, tolerance);`|根据容差设置计算 Moore-Penrose 伪逆。如果矩阵 A 的奇异值小于 tolerance，则将其视为 0。|

**另见**
[`inv`](inv-zh.md)
