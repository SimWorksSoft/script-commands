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
**描述**
一阶多维差分。

**语法**
|代码|功能|
|:---|:---|
|`v = diff(D);`|如果 *D* 是向量，则返回一个向量，其元素为 *D* 中相邻元素之差。如果 *D* 是矩阵，则返回一个矩阵，其元素为 *D* 中相邻行之差。|
|`v = diff(D, N);`|通过应用 *N* 次 `diff(D)` 运算，返回包含 *D* 的 *N* 阶差分的向量或矩阵。|

**另见**
[`integrate`](integrate-zh.md)
