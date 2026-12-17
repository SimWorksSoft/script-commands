---
title: ones
description: 介绍基础数学中 `ones` 命令的用途、语法和示例。
keywords: ones,Basic Maths,基础数学
businessId: Script-Commands_ones
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ones

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Creates a matrix filled with ones. If the inputs are two scalars, then creates a matrix of 1s with dimensions N x M.
If the input is a 2 element matrix, then creates a matrix with row and column dimensions equal to A[1] and A[2] respectively. This is useful when used in conjunction with `size()`:

`ones( size( X ) )`

will return a matrix of ones the same size as X.

**Syntax**
|Code|Function|
|:---|:---|
|`out = ones ( M , N )`|Creates a matrix of ones with number of rows and columns specified by two scalars (M - rows, and N - columns).|
|`out = ones ( A )`|Creates a matrix of ones with number of rows and columns specified by a 1 * 2 matrix (A(1) - rows, and A(2) - columns).|

**See also**
[`zeros`](zeros-zh.md)
