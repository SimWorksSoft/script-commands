---
title: triu
description: 介绍矩阵运算中 `triu` 命令的用途、语法和示例。
keywords: triu,Matrix Calculations,矩阵运算
businessId: Script-Commands_triu
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# triu

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the upper triangular part of A.

**Syntax**
|Code|Fucntion|
|:---|:---|
|` out = triu( A );`|Returns the upper triangular part of A.|
|`out = triu(x; k);`| Returns the elements on and above the k-th diagonal of A.  K = 0: main diagonal; K > 0: above the main diag; K < 0: below the main diag.|

**See also**
[`tril`](tril-zh.md)
