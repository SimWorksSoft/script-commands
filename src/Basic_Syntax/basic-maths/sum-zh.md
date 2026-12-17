---
title: sum
description: 介绍基础数学中 `sum` 命令的用途、语法和示例。
keywords: sum,Basic Maths,基础数学
businessId: Script-Commands_sum
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sum

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Sums the elements of a matrix.

**Syntax**
|Code|Function|
|:---|:---|
|`out = sum( A );`|Computes the sum of a matrix. If *A* is a vector, returns the sum of its elements. If *A* is a matrix, returns a row matrix containing the sums of each column of *A*.|
