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
**描述**
返回最大值的索引。

**语法**
|代码|功能|
|:---|:---|
|`out = maxi( A );`|返回最大值的索引。如果 *A* 是向量，则返回最大值的索引。如果 *A* 是 M \* N 矩阵，则返回一个行向量，包含 *A* 每列最大值的行索引。|

**另见**
[`max`](max-zh.md), [`min`](min-zh.md), [`mini`](mini-zh.md)
