---
title: size
description: 介绍基础数学中 `size` 命令的用途、语法和示例。
keywords: size,Basic Maths,基础数学
businessId: Script-Commands_size
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# size

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
`size` 函数返回输入参数的尺寸。

**语法**
|代码| 功能|
|:---|:---|
|`size( A )`|返回对象 *A* 的尺寸。|

对于不同的对象，`size` 函数返回不同的结果：
- 数值型（numeric）
`size` 返回一个矩阵，其第 1 个元素为行数，第 2 个元素为列数。

- 结构体（struct）
对于结构体输入，`size` 返回结构体的元素个数。

- 元胞数组（cell）
对于元胞数组输入，`size` 返回一个矩阵，其第 1 个元素为行数，第 2 个元素为列数。

**另见**
[`length`](length-zh.md), [`show`](../basic-operations/show-zh.md)
