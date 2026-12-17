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
**Description**
Condition number.

`rcond` computes an estimate of the condition number of the input matrix, A. `rcond()` uses the LAPACK routines DGECON, or ZGECON. Probably the most published way to compute the condition of a matrix is: Kcond = ||A|| * ||inv(A)||. Another method is to use the 1st and last singular values of *A*, Kcond=sigma(1)/sigma(n); `rcond` computes an ESTIMATE of the condition number without computing all of the columns of `inv(A)`. For more information see the LAPACK User's Guide.

**Syntax**
|Code| Function|
|:---|:---|
|`C=rcond(A);`|Computes an estimate of the condition number of the input matrix *A*.|
