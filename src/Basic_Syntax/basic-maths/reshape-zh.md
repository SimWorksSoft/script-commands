---
title: reshape
description: 介绍基础数学中 `reshape` 命令的用途、语法和示例。
keywords: reshape,Basic Maths,基础数学
businessId: Script-Commands_reshape
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# reshape

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
`reshape` does what its name implies, it reshapes the input matrix so that the return value has the number of rows and columns specified by the last two arguments. `reshape` will not reshape the matrix if the product of the new row and column dimensions does not equal the product of the existing row and column dimensions.

**Syntax**
|Code|	Function|
|:---|:---|
|`B = reshape ( A, sz )`|Returns a new matrix *B* from *A* reshaped by a vector *sz*.|
|`out = reshape ( A, sz1, ... szN )`|Returns a new matrix *B* from *A* reshaped by *sz1, ... szN.*|

**Examples**
```msf
m = [7,8,9;1,2,3;4,5,6;7,8,9];

n1 = reshape(m,2,6);
n2 = reshape(m,[6,1,2]);

szn1 = size(n1)
szn2 = size(n2)
```

Result:
```msf
szn1 =
             2             6
szn2 =
             6             1             2
```
