---
title: symm
description: 介绍矩阵运算中 `symm` 命令的用途、语法和示例。
keywords: symm,Matrix Calculations,矩阵运算
businessId: Script-Commands_symm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# symm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
`symm(A)` is the symmetric (Hermitian) part of A, (A+A')/2. It is the nearest symmetric  (Hermitian) matrix to A in both the 2- and the Frobenius norms.

**Syntax**
|Code|Fucntion|
|:---|:---|
|`ret = symm ( A )`|Returns the symmetric part of a matrix.|

**Example**
```msf
A = [1 + 2i, 2 + 5i;...
     3 + 7i, 4 + 1i ]

A_symm = symm(A)

# A_symm is a Hermitian matrix
D = A_symm - conj(A_symm.') # or D = A_symm - A_symm'
```

Result:
```msf
A =
              1 +           2i              2 +           5i
              3 +           7i              4 +           1i
A_symm =
              1 +           0i            2.5 -           1i
            2.5 +           1i              4 +           0i
D =
              0 +           0i              0 +           0i
              0 +           0i              0 +           0i
```
