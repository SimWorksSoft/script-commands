---
title: inf
description: 介绍基础数学中 `inf` 命令的用途、语法和示例。
keywords: inf,Basic Maths,基础数学
businessId: Script-Commands_inf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# inf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
根据 IEEE-754 标准返回一个值为无穷大的标量。与 `NaN` 不同，`inf == inf` 应返回 TRUE（1）。

**语法**
|代码| 功能 |
|:---|:---|
|`out = inf;`|返回一个值为无穷大的标量。|

**示例**
```msf
inf_1 = inf;
inf_2 = inf;

inf_1 == inf_2
```

结果：
```msf
val =
             1
```

**另见**
[`nan`](nan-zh.md)
