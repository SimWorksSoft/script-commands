---
title: sparse
description: 介绍矩阵运算中 `sparse` 命令的用途、语法和示例。
keywords: sparse,Matrix Calculations,矩阵运算
businessId: Script-Commands_sparse
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# sparse

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将满（稠密）存储转换为稀疏存储。

`sparse` 将其参数从稠密存储格式转换为稀疏存储格式。如果参数本身已经是稀疏格式，则会对其进行压缩（移除零元素）。这种稀疏存储格式通常称为按行稀疏存储（sparse row-wise storage），仅按行存储矩阵的非零元素。采用按行存储的原因包括：
- 矩阵与向量相乘 A * x 是非常常见的操作，使用按行存储可以高效执行。
- 按行（和按列）存储是一种非常通用的存储方案，适用于一般非对称矩阵。以这种方式存储对称矩阵会带来一定的额外开销，但开销很小。

对稀疏矩阵执行某些运算会返回稠密矩阵。例如，对稀疏矩阵执行余弦运算会创建一个稠密矩阵，原来为零的位置将变为 1。

稀疏矩阵的打印方式与满矩阵（稠密矩阵）不同，仅打印非零元素及其对应的行号和列号。

**语法**
|代码| 功能|
|:---|:---|
|`out = sparse( A );`|将满（稠密）存储转换为稀疏存储。|

**示例**
```msf
a = [0, 1, 0;
     2, 0, 0;
     0, 0, 3];
s = sparse(a)
```
结果：
```msf
s =
 (1, 2)    	           1
 (2, 1)    	           2
 (3, 3)    	           3
```
**另见**
[`spconvert`](spconvert-zh.md), [`full`](full-zh.md)
