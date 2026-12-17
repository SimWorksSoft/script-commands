---
title: lu
description: Computes the L and U factors of the matrix A.
keywords: lu,Matrix Calculations,矩阵运算
businessId: Script-Commands_lu
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# lu

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the L and U factors of the matrix A.

The function `lu` is a user-function that utilizes the built-in function `factor`. `factor` does the factorization using the LAPACK functions DGETRF/ZGETRF, and DGECON/ZGECON.

**Syntax**
|Code| Function|
|:---|:---|
|`[L, U, P] = lu (A)`|Computes the "LU" factors of the input matrix *A*. The input matrix must be square. `lu()` returns L, U, P. The factorization has the form: A = P'\*L\*U.|

**Example**

```msf
A = [17    24     1     8    15
    23     5     7    14    16
     4     6    13    20    22
    10    12    19    21     3
    11    18    25     2     9]

[L, U, P] = lu(A);

P.' * L * U
```
Result:

```msf
A =
            17            24             1             8            15
            23             5             7            14            16
             4             6            13            20            22
            10            12            19            21             3
            11            18            25             2             9
 

val =
            17            24             1             8            15
            23             5             7            14            16
             4             6            13            20            22
            10            12            19            21             3
            11            18            25             2             9

```
