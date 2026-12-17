---
title: mnorm
description: Computes the matrix norm.
keywords: mnorm,Matrix Calculations,矩阵运算
businessId: Script-Commands_mnorm
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# mnorm

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the matrix norm.

**Syntax**
|Code| Function|
|:---|:---|
|`N=mnorm(A);`| Computes the 1-norm of the input matrix. |
|`N=mnorm(A,'TYPE' );`|Computes the matrix norm. The input parameter *'TYPE'* allows the user to specify the desired type of matrix norm with a string argument. The details about *'TYPE'*  can be seen below.|

The input parameter *'TYPE'* that can be used:
- M or m
Returns `max(abs( A ))`.

- 1, O or o
Returns the 1-norm (default), the largest column `max(sum(abs(A)))`.

- 2
Returns the matrix 2-norm (largest singular value).

- I or i
Returns the infinity-norm, the largest row `max(sum(abs(A')))`.

- F, f, E or e
Returns the Frobenius norm.

LAPACK subroutines DLANGE and ZLANGE are used to compute all norms, except the 2-norm.

*Note:* If *'TYPE'* is `Inf` (the output from `inf()`, for example), then `norm` will compute the Infinity norm of the matrix *A*.

**See also**
[`vpnorm`](vpnorm.md)
