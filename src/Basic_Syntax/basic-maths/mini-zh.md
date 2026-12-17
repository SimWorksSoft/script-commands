---
title: mini
description: 介绍基础数学中 `mini` 命令的用途、语法和示例。
keywords: mini,Basic Maths,基础数学
businessId: Script-Commands_mini
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# mini

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the index of the minimum value.

**Syntax**
|Code|Function|
|:---|:---|
|`out =  mini( A );`|Returns the index of the minimum value. If *A* is a vector, returns the index of the minimum value. If *A* is a M \* N matrix, returns a row-vector of the row indices of the minimum column values of A.|

**See also**
[`max`](max-zh.md), [`maxi`](maxi-zh.md), [`min`](min-zh.md)
