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
**描述**
对矩阵元素求和。

**语法**
|代码|功能|
|:---|:---|
|`out = sum( A );`|计算矩阵的和。如果 *A* 是向量，则返回其所有元素之和。如果 *A* 是矩阵，则返回一个包含 *A* 每一列元素之和的行矩阵。|
