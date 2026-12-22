---
title: rcond
description: 介绍矩阵运算中 `rcond` 命令的用途、语法和示例。
keywords: rcond,Matrix Calculations,矩阵运算
businessId: Script-Commands_rcond
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# rcond

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
条件数。

`rcond` 计算输入矩阵 A 的条件数估计值。`rcond()` 使用 LAPACK 子程序 DGECON 或 ZGECON。计算矩阵条件数最常见的方法是：Kcond = ||A|| * ||inv(A)||。另一种方法是使用 *A* 的第一个和最后一个奇异值：Kcond = sigma(1)/sigma(n)。`rcond` 无需计算 `inv(A)` 的所有列即可得到条件数的估计值。更多信息请参阅《LAPACK User's Guide》。

**语法**
|代码| 功能|
|:---|:---|
|`C=rcond(A);`|计算输入矩阵 *A* 的条件数估计值。|
