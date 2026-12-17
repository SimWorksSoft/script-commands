---
title: rot90
description: B = rot90(A) is the 90 degrees counterclockwise rotation of matrix A.
keywords: rot90,Basic Maths,基础数学
businessId: Script-Commands_rot90
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rot90

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
`B = rot90(A)` is the 90 degrees counterclockwise rotation of matrix A.

If A is an N-D array, `rot90(A)` rotates in the plane formed by the first and second dimensions, `rot90(A,K)` is the K * 90 degrees rotation of A, K = +-1,+-2,...

**Syntax**

|Code|	Function|
|:---|:---|
|`B = rot90(A)`|Rotates array *A* 90 degrees. |
|`B = rot90(A, K)`|Returns *B* which is the K * 90 degrees rotation of *A*. |

**See also**
[`flip`](flip.md)
