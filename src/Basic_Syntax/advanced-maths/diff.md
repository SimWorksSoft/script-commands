---
title: diff
description: 1-order nD difference.
keywords: diff,Advanced Maths,高等数学
businessId: Script-Commands_diff
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# diff

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
1-order nD difference.

**Syntax**
|Code|Function|
|:---|:---|
|`v = diff(D);`|If *D* is a vector, returns the vector whose elements are the  difference between the adjacent element of *D*. If *D* is a matrix, returns a matrix whose elements are the differences between the rows of *D*.|
|`v = diff(D, N);`|Returns a vector or matrix containing the *N* th difference of *D* by applying the `diff(D)` operation for *N* times.|

**See also**
[`integrate`](integrate.md)
