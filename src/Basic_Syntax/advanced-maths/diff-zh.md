---
title: diff
description: 介绍高等数学中 `diff` 命令的用途、语法和示例。
keywords: diff,Advanced Maths,高等数学
businessId: Script-Commands_diff
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# diff

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
1-order nD difference.

**Syntax**
|Code|Function|
|:---|:---|
|`v = diff(D);`|If *D* is a vector, returns the vector whose elements are the  difference between the adjacent element of *D*. If *D* is a matrix, returns a matrix whose elements are the differences between the rows of *D*.|
|`v = diff(D, N);`|Returns a vector or matrix containing the *N* th difference of *D* by applying the `diff(D)` operation for *N* times.|

**See also**
[`integrate`](integrate-zh.md)
