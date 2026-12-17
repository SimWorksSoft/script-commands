---
title: tril
description: 介绍矩阵运算中 `tril` 命令的用途、语法和示例。
keywords: tril,Matrix Calculations,矩阵运算
businessId: Script-Commands_tril
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# tril

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the lower triangular part of A.

**Syntax**
|Code|Fucntion|
|:---|:---|
|`out = tril( A );`|Returns the lower triangular part of *A*.|
|`out = tril( A, K );`|Returns the elements on and below the K-th diagonal of *A*. K = 0: main diagonal; K > 0: above the main diag; K < 0: below the main diag.|

**See also**
[`triu`](triu-zh.md)
