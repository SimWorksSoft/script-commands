---
title: diag
description: 介绍矩阵运算中 `diag` 命令的用途、语法和示例。
keywords: diag,Matrix Calculations,矩阵运算
businessId: Script-Commands_diag
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# diag

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
使用输入参数构造对角矩阵或提取对角线元素。

如果第一个参数 A 是 1xN 矩阵，则根据输入构造对角矩阵。如果指定了可选参数 K（标量），则创建一个以该向量作为第 K 条对角线的矩阵。

>K = 0，输入元素排列在主对角线上。
>K < 0，输入元素排列在主对角线下方。
>K > 0，输入元素排列在主对角线上方。

如果第一个参数是 MxN 矩阵，则从输入矩阵的对角线元素构造一个 1xN 矩阵。如果指定了可选参数 K，则返回输入矩阵第 K 条对角线上的向量。

>K = 0，新构造向量的元素来自输入矩阵的主对角线。
>K < 0，新构造向量的元素来自输入矩阵主对角线下方的对角线。
>K > 0，新构造向量的元素来自输入矩阵主对角线上方的对角线。

**语法**
|代码|功能|
|:---|:---|
|`out = diag( A );`|如果第一个参数 A 是 1xN 矩阵，则根据输入构造对角矩阵。如果第一个参数是 MxN 矩阵，则从输入矩阵的对角线元素构造 1xN 矩阵。|
|`out = diag( A, K );`|如果第一个参数 A 是 1xN 矩阵，则构造一个以该向量作为第 K 条对角线的矩阵。如果第一个参数是 MxN 矩阵，则从输入矩阵的第 K 条对角线元素构造 1xN 矩阵。|

**示例**

```msf
# create matrix A
A = [1, 2, 3 ];

# use A to construct a new matrix 
# and the elements of A are arranged on the main diagonal 
B_onMainDiag = diag(A, 0)

# use A to construct a new matrix and
# the elements of A are arranged on the first diagonal above the main diagonal
B_aboveMainDialog = diag(A, 1)

# use A to construct a new matrix and
# the elements of A are arranged on the second diagonal below the main diagonal
B_belowMainDialog = diag(A, -2)
```

结果：

```msf
B_onMainDiag =
             1             0             0
             0             2             0
             0             0             3
B_aboveMainDialog =
             0             1             0             0
             0             0             2             0
             0             0             0             3
             0             0             0             0
B_belowMainDialog =
             0             0             0             0             0
             0             0             0             0             0
             1             0             0             0             0
             0             2             0             0             0
             0             0             3             0             0
```

**另见**
[`tril`](tril-zh.md), [`triu`](triu-zh.md)
