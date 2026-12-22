---
title: mnorm
description: 介绍矩阵运算中 `mnorm` 命令的用途、语法和示例。
keywords: mnorm,Matrix Calculations,矩阵运算
businessId: Script-Commands_mnorm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# mnorm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算矩阵范数。

**语法**
|代码| 功能|
|:---|:---|
|`N=mnorm(A);`| 计算输入矩阵的 1-范数。 |
|`N=mnorm(A,'TYPE' );`|计算矩阵范数。输入参数 *'TYPE'* 允许用户通过字符串参数指定所需的矩阵范数类型。关于 *'TYPE'* 的详细说明见下文。|

可用的输入参数 *'TYPE'* 包括：
- M 或 m
返回 max(abs( A ))。

- 1、O 或 o
返回 1-范数（默认），即最大列和 `max(sum(abs(A)))`。

- 2
返回矩阵 2-范数（最大奇异值）。

- I 或 i
返回无穷范数，即最大行和 `max(sum(abs(A')))`。

- F、f、E 或 e
返回 Frobenius 范数。

除 2-范数外，所有范数均使用 LAPACK 子程序 DLANGE 和 ZLANGE 计算。

*注意：*如果 *'TYPE'* 为 Inf（例如来自 `inf()` 的输出），则 `norm` 将计算矩阵 *A* 的无穷范数。

**另见**
[`vpnorm`](vpnorm-zh.md)
