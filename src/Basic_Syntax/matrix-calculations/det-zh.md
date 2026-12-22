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
**描述**
矩阵行列式。

`det` 计算矩阵参数的行列式。`det` 使用 LAPACK 函数对输入矩阵进行分解，并使用 LINPACK 算法计算行列式。

**语法**
|代码| 功能|
|:---|:---|
|`D=det(A);`|计算矩阵 *A* 的行列式。|

**示例**

```msf
a=[1 ,   2 ,  4;
   7,   4 ,  8;
   2 ,   3 ,  9];
d=det(a) 
```
结果：
```msf
d =
           -30 
```
