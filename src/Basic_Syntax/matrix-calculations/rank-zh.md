---
title: rank
description: 介绍矩阵运算中 `rank` 命令的用途、语法和示例。
keywords: rank,Matrix Calculations,矩阵运算
businessId: Script-Commands_rank
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# rank

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
