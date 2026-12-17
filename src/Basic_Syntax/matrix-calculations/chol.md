---
title: chol
description: Cholesky factorization, uses the LAPACK subroutine DPOTRF and ZPOTRF.
keywords: chol,Matrix Calculations,矩阵运算
businessId: Script-Commands_chol
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# chol

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Cholesky factorization, uses the LAPACK subroutine DPOTRF and ZPOTRF.

**Syntax**
|Code| Function|
|:---|:---|
|`U=chol(A)`| Computes the Cholesky factorization of the input matrix. The input matrix must be real symmetric positive definite, or complex Hermitian positive definite.| 

`chol()` produces an upper triangular matrix $U$, where $U'* U = A$.

**Example**

```msf
a = [    54,           36,           78  
         36,           29,           67  
         78,           67,          161  ]

u=chol(a);

u.' * u
```
Result:
```msf
a =
            54            36            78
            36            29            67
            78            67           161
val =
            54            36            78
            36            29            67
            78            67           161
 
```
