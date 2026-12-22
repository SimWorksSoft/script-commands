---
title: linspace
description: 介绍基础数学中 `linspace` 命令的用途、语法和示例。
keywords: linspace,Basic Maths,基础数学
businessId: Script-Commands_linspace
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# linspace

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
生成线性等间距向量。

**语法**
|代码|功能|
|:---|:---|
|`ret = linspace ( s1 , s2 );`|生成一个在 *s1* 和 *s2* 之间包含 100 个等间距点的向量。|
|`ret = linspace ( s1, s2, n);`|生成一个在 *s1* 和 *s2* 之间包含 *n* 个等间距点的向量。|

**示例**
生成一个在 $\pi$ 和 $2\pi$ 之间包含 600 个等间距点的向量。

```msf
L = linspace(pi, 2*pi, 600);
```

**另见**
[`logspace`](logspace-zh.md)
