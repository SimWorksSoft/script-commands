---
title: sylv
description: Solves the Sylvester matrix equation.
keywords: sylv,Matrix Calculations,矩阵运算
businessId: Script-Commands_sylv
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# sylv

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Solves the Sylvester matrix equation.

**Syntax**
|Code|Function|
|:---|:---|
|`X=sylv(A,B,C);`|Solves the Sylvester equation $A*X+X*B=C$. The method forms the single vector equation using Kronecker products.|
