---
title: factor
description: Factors a square matrix.
keywords: factor,Matrix Calculations,矩阵运算
businessId: Script-Commands_factor
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# factor

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Factors a square matrix.

The `factor` function computes the LU factorization of the input matrix A. `factor` returns 3 elements.

**Syntax**
|Code| Function|
|:---|:---|
|`[LU, Pvt, Rcond] = factor(A);`|If A is a general matrix, returns a matrix *LU* containing the LU factors, a vector *Pvt* containing the pivot indices, and the inverse of the condition estimate *Rcond*.|
|`[Ldl, Pvt, Rcond] = factor(A);`|If A is a symmetric matrix, returns a matrix *Ldl* containing the block diagonal matrix *D*, and the multipliers used to obtain *L*. The *Pvt* and *Rcond* are the same as above.|

The user can override `factor`'s choice of solution type with the optional argument 'TYPE'.
|Code| Function|
|:---|:---|
|`[LU, Pvt, Rcond] = factor(A, 'TYPE');`|'TYPE' can be 'g' or 'G', means the general solution is used.|
|`[Ldl, Pvt, Rcond] = factor(A, 'TYPE');`|'TYPE' can be  's' or 'S', means the symmetric solution is used.|

`factor` utilizes the LAPACK subroutines DSYTRF, DSYCON or ZHETRF, ZHECON.
`factor` returns the results in the above format, so that they may be conveniently used with `backsub` for repetitive solutions. The user-function `lu` will separate the results from factor into separate L and U matrices.

**Example**

```msf
A = [10, -7, 0;
     -3,  2, 6;
      5, -1, 5];

[LU, Pvt, RCond] = factor(A);
[L, U, P] = lu(A);
# LU is combined from matrix L and matrix U.
L
U
LU
```

Result: 

```msf
L =
             1             0             0
           0.5             1             0
          -0.3         -0.04             1
U =
            10            -7             0
             0           2.5             5
             0             0           6.2
LU =
            10            -7             0
           0.5           2.5             5
          -0.3         -0.04           6.2
```
