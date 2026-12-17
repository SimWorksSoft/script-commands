---
title: lyap
description: Solves the general form of the Lyapunov (Sylvester) equation.
keywords: lyap,Matrix Calculations,矩阵运算
businessId: Script-Commands_lyap
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# lyap

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Solves the general form of the Lyapunov (Sylvester) equation.

`lyap` solves the general form of the Lyapunov (Sylvester) equation:

$$ A* X + X * B = -C $$

To solve the special form of the Lyapunov equation:

$$ A*X + X*A' = -C $$

We can use this method: `lyap (A,A',C)`.
**Syntax**
|Code|Fucntion|
|:---|:---|
|`out = lyap ( A , B , C ); `|Solves the general form of the Lyapunov (Sylvester) equation.|

**See also**
[`schur`](schur.md), [`sylv`](sylv.md)
