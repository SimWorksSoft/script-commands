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
**描述**
`symm(A)` 返回矩阵 A 的对称（Hermitian）部分，即 (A+A')/2。在 2-范数和 Frobenius 范数意义下，它是与 A 最接近的对称（Hermitian）矩阵。

**语法**
|代码|功能|
|:---|:---|
|`ret = symm ( A )`|返回矩阵的对称部分。|

**示例**
```msf
A = [1 + 2i, 2 + 5i;...
     3 + 7i, 4 + 1i ]

A_symm = symm(A)

# A_symm is a Hermitian matrix
D = A_symm - conj(A_symm.') # or D = A_symm - A_symm'
```

结果：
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
