---
title: tril
description: 介绍矩阵运算中 `tril` 命令的用途、语法和示例。
keywords: tril,Matrix Calculations,矩阵运算
businessId: Script-Commands_tril
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# tril

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回矩阵 A 的下三角部分。

**语法**
|代码|功能|
|:---|:---|
|`out = tril( A );`|返回矩阵 *A* 的下三角部分。|
|`out = tril( A, K );`|返回矩阵 *A* 第 K 条对角线及其下方的元素。K = 0：主对角线；K > 0：主对角线上方；K < 0：主对角线下方。|

**另见**
[`triu`](triu-zh.md)
