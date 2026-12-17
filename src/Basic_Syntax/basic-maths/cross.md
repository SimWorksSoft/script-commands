---
title: cross
description: Computes the vector cross product.
keywords: cross,Basic Maths,基础数学
businessId: Script-Commands_cross
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cross

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the vector cross product.

**Syntax**
|Code| Function |
|:---|:---|
|`out = cross(A, B);`|Computes the vector cross product of vector A and B(two 3-by-1 matrices). If A and B are matrices, they must be 3 \* n matrices, the `cross` function will calculate the cross product between A(:, m) and B(:, m).|

**See also**
[`dot`](dot.md)
