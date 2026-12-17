---
title: ones
description: Creates a matrix filled with ones. If the inputs are two scalars, then creates a matrix of 1s with dimensions N x M. If the input is a 2 element matrix, then...
keywords: ones,Basic Maths,基础数学
businessId: Script-Commands_ones
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ones

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`zeros`](zeros.md)
