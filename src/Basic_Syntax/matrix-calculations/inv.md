---
title: inv
description: Computes the inverse of a matrix.
keywords: inv,Matrix Calculations,矩阵运算
businessId: Script-Commands_inv
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# inv

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the inverse of a matrix.

`inv( A )` computes the inverse of A. The `inv` function, because it uses the `solve` function, uses a symmetric/hermitian solver if the coefficient matrix is symmetric/hermitian.

**Syntax**
|Code|Function|
|:---|:---|
|`out = inv(P);`|Computes the inverse of a matrix *P*.|

**See also**
[`pinv`](pinv.md)
