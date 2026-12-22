---
title: spconvert
description: 介绍矩阵运算中 `spconvert` 命令的用途、语法和示例。
keywords: spconvert,Matrix Calculations,矩阵运算
businessId: Script-Commands_spconvert
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# spconvert

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将满列矩阵转换为稀疏存储。

`spconvert` 将其参数转换为稀疏存储格式，或从稀疏存储格式转换回来。如果参数是一个 3 列（或 4 列）的满矩阵，则会将其转换为稀疏存储格式。前两列作为第三列元素的行索引和列索引。输入矩阵的行无需按任何特定顺序排列。如果存在重复元素（相同的行号和列号），则会对它们求和。

如果参数是一个稀疏矩阵，则会将其转换为一个 3 列的满矩阵。前两列是每个非零元素的行索引和列索引，第三列包含对应的元素值（如果矩阵为复数矩阵，则为第 3 列和第 4 列）。

**语法**
|代码| 功能|
|:---|:---|
|`out = spconvert ( A );`|将满列矩阵转换为稀疏存储。|

**示例**
创建一个 1000 行 1000 列的全零稀疏矩阵。

```msf
s = spconvert([ 1000, 1000, 0 ])
show(s);
```
结果：
```msf
s =
	[all zeros]
	nr                  :	1000
	nc                  :	1000
	n                   :	1e+06
	nnz                 :	0
	class               :	num
	type                :	real
	storage             :	sparse
```

**另见**
[`sparse`](sparse-zh.md), [`full`](full-zh.md)
