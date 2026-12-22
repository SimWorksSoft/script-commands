---
title: zeros
description: 介绍基础数学中 `zeros` 命令的用途、语法和示例。
keywords: zeros,Basic Maths,基础数学
businessId: Script-Commands_zeros
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# zeros

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回一个所有元素均为零的矩阵。

**语法**
|代码|功能|
|:---|:---|
|`out = zeros ( M, N )`|创建一个由两个标量指定行数和列数的全零矩阵（M 为行数，N 为列数）。|
|`out = zeros ( A )`|创建一个由 1 * 2 矩阵指定行数和列数的全零矩阵（A(1) 为行数，A(2) 为列数）。|

**示例**
```msf
Z = zeros( 3 , 3 )
A = rand([2,4])
B = zeros( size(A) )
Size = size(B)
```
结果：
```msf
Z =
             0             0             0
             0             0             0
             0             0             0
A =
   0.740586579   0.759322286   0.324714601   0.651859522
   0.312950581   0.151108995   0.841534674   0.385818511
B =
             0             0             0             0
             0             0             0             0
Size =
             2             4
```

**另见**
[`ones`](ones-zh.md)
