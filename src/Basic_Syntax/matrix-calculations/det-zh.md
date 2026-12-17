---
title: det
description: 介绍矩阵运算中 `det` 命令的用途、语法和示例。
keywords: det,Matrix Calculations,矩阵运算
businessId: Script-Commands_det
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# det

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
