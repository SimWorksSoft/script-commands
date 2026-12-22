---
title: acosd
description: 介绍基础数学中 `acosd` 命令的用途、语法和示例。
keywords: acosd,Basic Maths,基础数学
businessId: Script-Commands_acosd
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# acosd

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
计算反余弦值，输出结果的单位为度。

三角函数均为标量函数，返回值为对输入逐元素执行三角运算的结果。

所有三角函数均调用 C 语言数学库函数，因此关于取值范围和错误条件的详细信息，请查阅系统对应的手册页。

**语法**
|代码| 功能|
|:---|:---|
|`out = acosd( A );`|计算反余弦值，输出结果的单位为度。|

**另见**
[`asind`](asind-zh.md)
