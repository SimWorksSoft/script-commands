---
title: tril
description: Returns the lower triangular part of A.
keywords: tril,Matrix Calculations,矩阵运算
businessId: Script-Commands_tril
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# tril

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the lower triangular part of A.

**Syntax**
|Code|Fucntion|
|:---|:---|
|`out = tril( A );`|Returns the lower triangular part of *A*.|
|`out = tril( A, K );`|Returns the elements on and below the K-th diagonal of *A*. K = 0: main diagonal; K > 0: above the main diag; K < 0: below the main diag.|

**See also**
[`triu`](triu.md)
