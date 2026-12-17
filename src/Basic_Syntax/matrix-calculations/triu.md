---
title: triu
description: Returns the upper triangular part of A.
keywords: triu,Matrix Calculations,矩阵运算
businessId: Script-Commands_triu
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# triu

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the upper triangular part of A.

**Syntax**
|Code|Fucntion|
|:---|:---|
|` out = triu( A );`|Returns the upper triangular part of A.|
|`out = triu(x; k);`| Returns the elements on and above the k-th diagonal of A.  K = 0: main diagonal; K > 0: above the main diag; K < 0: below the main diag.|

**See also**
[`tril`](tril.md)
