---
title: rcond
description: Condition number.
keywords: rcond,Matrix Calculations,矩阵运算
businessId: Script-Commands_rcond
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# rcond

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Condition number.

`rcond` computes an estimate of the condition number of the input matrix, A. `rcond()` uses the LAPACK routines DGECON, or ZGECON. Probably the most published way to compute the condition of a matrix is: Kcond = ||A|| * ||inv(A)||. Another method is to use the 1st and last singular values of *A*, Kcond=sigma(1)/sigma(n); `rcond` computes an ESTIMATE of the condition number without computing all of the columns of `inv(A)`. For more information see the LAPACK User's Guide.

**Syntax**
|Code| Function|
|:---|:---|
|`C=rcond(A);`|Computes an estimate of the condition number of the input matrix *A*.|
