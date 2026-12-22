---
title: log10
description: 介绍基础数学中 `log10` 命令的用途、语法和示例。
keywords: log10,Basic Maths,基础数学
businessId: Script-Commands_log10
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# log10

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回输入参数以 10 为底的对数。

**语法**
|代码| 功能|
|:---|:---|
|`out = log10( A );`|返回输入参数以 10 为底的对数。如果输入参数是矩阵，则按元素执行 `log10` 运算。|

>注意：`log10` 函数目前尚未支持复数（COMPLEX）数据。

**另见**
[`log`](log-zh.md)
