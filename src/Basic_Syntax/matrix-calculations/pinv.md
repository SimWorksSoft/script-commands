---
title: pinv
description: Computes the Moore-Penrose pseudoinverse.
keywords: pinv,Matrix Calculations,矩阵运算
businessId: Script-Commands_pinv
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# pinv

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the Moore-Penrose pseudoinverse.

**Syntax**
|Code|Fucntion|
|:---|:---|
|`pinv(A);`|Computes the Moore-Penrose pseudoinverse.|
|`pinv(A, tolerance);`|Computes the Moore-Penrose pseudoinverse according to the tolerance setting. If a singular value of A is smaller than tolerance, it will be treated as 0. |

**See also**
[`inv`](inv.md)
