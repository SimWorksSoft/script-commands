---
title: inv
description: 介绍矩阵运算中 `inv` 命令的用途、语法和示例。
keywords: inv,Matrix Calculations,矩阵运算
businessId: Script-Commands_inv
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# inv

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算矩阵的逆。

`inv( A )` 计算矩阵 A 的逆。由于 `inv` 函数内部调用了 `solve` 函数，因此当系数矩阵为对称矩阵或 Hermitian 矩阵时，会自动使用对称/Hermitian 求解器。

**语法**
|代码|功能|
|:---|:---|
|`out = inv(P);`|计算矩阵 *P* 的逆。|

**另见**
[`pinv`](pinv-zh.md)
