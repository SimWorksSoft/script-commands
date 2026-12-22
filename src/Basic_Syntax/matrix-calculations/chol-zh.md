---
title: chol
description: 介绍矩阵运算中 `chol` 命令的用途、语法和示例。
keywords: chol,Matrix Calculations,矩阵运算
businessId: Script-Commands_chol
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# chol

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
Cholesky 分解，使用 LAPACK 子程序 DPOTRF 和 ZPOTRF。

**语法**
|代码| 功能|
|:---|:---|
|`U=chol(A)`| 计算输入矩阵的 Cholesky 分解。输入矩阵必须为实对称正定矩阵或复 Hermitian 正定矩阵。| 

`chol()` 生成一个上三角矩阵 $U$，满足 $U'* U = A$。

**示例**

```msf
a = [    54,           36,           78  
         36,           29,           67  
         78,           67,          161  ]

u=chol(a);

u.' * u
```
结果：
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
