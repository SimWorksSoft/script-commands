---
title: rank
description: Rank of matrix.
keywords: rank,Matrix Calculations,矩阵运算
businessId: Script-Commands_rank
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# rank

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Rank of matrix.

**Syntax**
|Code| Function|
|:---|:---|
|`k=rank(A);`| Returns the rank of matrix *A*.|
|`k=rank(A,tol);`|Specifies a different tolerance to use in the rank computation. The rank is computed as the number of singular values of *A* that are larger than *tol*.|

**Example**

```msf
a=[1 ,   2 ,  4;
   7,   4 ,  8;
   2 ,   3 ,  9];
k=rank(a) 
```
Result:
```msf
k =
             3  
```
