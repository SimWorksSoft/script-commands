---
title: maxi
description: 介绍基础数学中 `maxi` 命令的用途、语法和示例。
keywords: maxi,Basic Maths,基础数学
businessId: Script-Commands_maxi
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# maxi

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the index of the maximum value.

**Syntax**
|Code|Function|
|:---|:---|
|`out = maxi( A );`|Returns the index of the maximum value. If *A* is a vector, returns the index of the largest value. If *A* is a M \* N matrix, returns a row-vector of the row indices of the largest column values of A.|

**See also**
[`max`](max-zh.md), [`min`](min-zh.md), [`mini`](mini-zh.md)
