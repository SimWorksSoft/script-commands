---
title: det
description: Matrix determinant.
keywords: det,Matrix Calculations,矩阵运算
businessId: Script-Commands_det
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# det

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Matrix determinant.

`det` computes the determinant of the matrix argument. `det` uses the LAPACK functions to factor the input, and the LINPACK algorithm to calculate the determinant.

**Syntax**
|Code| Function|
|:---|:---|
|`D=det(A);`|Computes the determinant of the matrix *A*.|

**Example**

```msf
a=[1 ,   2 ,  4;
   7,   4 ,  8;
   2 ,   3 ,  9];
d=det(a) 
```
Result:
```msf
d =
           -30 
```
