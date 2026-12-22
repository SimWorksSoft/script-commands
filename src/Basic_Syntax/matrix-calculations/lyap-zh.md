---
title: lyap
description: 介绍矩阵运算中 `lyap` 命令的用途、语法和示例。
keywords: lyap,Matrix Calculations,矩阵运算
businessId: Script-Commands_lyap
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# lyap

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
求解一般形式的 Lyapunov（Sylvester）方程。

`lyap` 求解一般形式的 Lyapunov（Sylvester）方程：

$$ A* X + X * B = -C $$

要求解特殊形式的 Lyapunov 方程：

$$ A*X + X*A' = -C $$

可以使用如下方式：`lyap (A,A',C)`。
**语法**
|代码|功能|
|:---|:---|
|`out = lyap ( A , B , C ); `|求解一般形式的 Lyapunov（Sylvester）方程。|

**另见**
[`schur`](schur-zh.md), [`sylv`](sylv-zh.md)
