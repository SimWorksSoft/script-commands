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
**Description**
Returns a scalar whose value is infinity, according to IEEE-754. Unlike `NaN`, `inf == inf` should return TRUE (1).

**Syntax**
|Code| Function |
|:---|:---|
|`out = inf;`|Returns a scalar whose value is infinity.|

**Example**
```msf
inf_1 = inf;
inf_2 = inf;

inf_1 == inf_2
```
Result:
```msf
val =
             1
```

**See also**
[`nan`](nan-zh.md)
