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
**描述**
矩阵的秩。

**语法**
|代码| 功能|
|:---|:---|
|`k=rank(A);`| 返回矩阵 *A* 的秩。|
|`k=rank(A,tol);`|指定用于秩计算的不同容差。秩按矩阵 *A* 中大于 *tol* 的奇异值个数计算。|

**示例**

```msf
a=[1 ,   2 ,  4;
   7,   4 ,  8;
   2 ,   3 ,  9];
k=rank(a) 
```
结果：
```msf
k =
             3  
```
