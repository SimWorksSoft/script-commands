---
title: compan
description: 介绍基础数学中 `compan` 命令的用途、语法和示例。
keywords: compan,Basic Maths,基础数学
businessId: Script-Commands_compan
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# compan

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
伴随矩阵。

如果输入 *P* 是一个 (n+1) 维向量，则 `compan( P )` 返回一个 n×n 的伴随矩阵，其第一行为 -P(2:n+1)/P(1)。

**语法**
|代码|功能|
|:---|:---|
|`out = compan( P );`|返回 *P* 的伴随矩阵。|

**另见**
[`inv`](../matrix-calculations/inv-zh.md)
