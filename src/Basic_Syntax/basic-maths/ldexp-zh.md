---
title: ldexp
description: 介绍基础数学中 `ldexp` 命令的用途、语法和示例。
keywords: ldexp,Basic Maths,基础数学
businessId: Script-Commands_ldexp
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ldexp

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将浮点数乘以 2 的整数次幂。

`ldexp` 返回一个数值矩阵，包含以下运算的结果值：
$$X * 2^{EXP}$$

*X* 和 *EXP* 的维度必须相同。或者，*EXP* 可以是一个标量，与 *X* 的尺寸无关。

**语法**
|代码| 功能|
|:---|:---|
|`out = ldexp( X , EXP );`|将浮点数 *X* 乘以 2 的整数（*EXP*）次幂。|

**另见**
[`frexp`](frexp-zh.md)
