---
title: logspace
description: 介绍基础数学中 `logspace` 命令的用途、语法和示例。
keywords: logspace,Basic Maths,基础数学
businessId: Script-Commands_logspace
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# logspace

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
生成对数等间距向量。

**语法**
|代码|功能|
|:---|:---|
|`out = logspace(L1, L2);`|生成一个在数量级 $10^{L1}$ 和 $10^{L2}$ 之间包含 50 个对数等间距点的向量。|
|`out = logspace(L1, L2, n);`|生成一个在数量级 $10^{L1}$ 和 $10^{L2}$ 之间包含 *n* 个对数等间距点的向量。|

**示例**
```msf
L = logspace(1, 3, 1000);
```

**另见**
[`linspace`](linspace-zh.md)
