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
**Description**
Returns a matrix with all zero elements.

**Syntax**
|Code|Function|
|:---|:---|
|`out = zeros ( M, N )`|Creates a matrix of zeros with number of rows and columns specified by two scalars (M - rows, and N - columns).|
|`out = zeros ( A )`|Creates a matrix of zeros with number of rows and columns specified by a 1 * 2 matrix (A(1) - rows, and A(2) - columns).|

**Examples**
```msf
Z = zeros( 3 , 3 )
A = rand([2,4])
B = zeros( size(A) )
Size = size(B)
```
Result:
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

**See also**
[`ones`](ones-zh.md)
