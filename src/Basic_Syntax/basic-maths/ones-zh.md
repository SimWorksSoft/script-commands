---
title: ones
description: 介绍基础数学中 `ones` 命令的用途、语法和示例。
keywords: ones,Basic Maths,基础数学
businessId: Script-Commands_ones
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ones

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
创建一个全为 1 的矩阵。如果输入为两个标量，则创建一个尺寸为 N x M 的全 1 矩阵。
如果输入是一个包含 2 个元素的矩阵，则创建一个行数和列数分别等于 A[1] 和 A[2] 的矩阵。与 `size()` 配合使用时非常有用：

`ones( size( X ) )`

将返回一个与 X 尺寸相同的全 1 矩阵。

**语法**
|代码|功能|
|:---|:---|
|`out = ones ( M , N )`|创建一个由两个标量指定行数和列数的全 1 矩阵（M 为行数，N 为列数）。|
|`out = ones ( A )`|创建一个由 1 * 2 矩阵指定行数和列数的全 1 矩阵（A(1) 为行数，A(2) 为列数）。|

**另见**
[`zeros`](zeros-zh.md)
