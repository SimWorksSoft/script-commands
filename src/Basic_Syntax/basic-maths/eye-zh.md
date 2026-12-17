---
title: eye
description: 介绍基础数学中 `eye` 命令的用途、语法和示例。
keywords: eye,Basic Maths,基础数学
businessId: Script-Commands_eye
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# eye

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Creates an identity matrix with specified size.

If the input is A, a matrix with two elements, then the 1st element of A determines the number of rows, and the 2nd element of A determines the number of columns of the new matrix.

The matrix input option exists so that:

`eye( size( X ) )`

will work.

**Syntax**
|Code|Function|
|:---|:---|
|`eye(S1, S2)`|Creates a matrix whose elements are ones in the diagonal and zeros elsewhere with number of rows and columns specified by two scalars (S1 - rows, and S2 - columns).  If S1 is equal to S2, the newly created matrix is an identity matrix.|
|`eye(A)`|Creates a matrix whose elements are ones in the diagonal and zeros elsewhere with number of rows and columns specified by a 1 * 2 matrix (A(1) - rows, and A(2) - columns).|

**See also** 
[`ones`](ones-zh.md), [`zeros`](zeros-zh.md)
