---
title: sylv
description: 介绍矩阵运算中 `sylv` 命令的用途、语法和示例。
keywords: sylv,Matrix Calculations,矩阵运算
businessId: Script-Commands_sylv
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# sylv

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
求解 Sylvester 矩阵方程。

**语法**
|代码|功能|
|:---|:---|
|`X=sylv(A,B,C);`|求解 Sylvester 方程 $A*X+X*B=C$。该方法利用 Kronecker 积构造单个向量方程进行求解。|
