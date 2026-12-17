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
**Description**
Multiplies floating point number by integral power of 2.

`ldexp` returns a numeric matrix which contains the value(s) resulting from the operation:
$$X * 2^{EXP}$$        

The dimensions of X and EXP must be the same. Optionally, EXP can be a scalar, independent of the size of X.

**Syntax**
|Code| Function|
|:---|:---|
|`out = ldexp( X , EXP );`|Multiplies floating point number *X* by integral ( *EXP* ) power of 2.|

**See also**
[`frexp`](frexp-zh.md)
