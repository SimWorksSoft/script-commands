---
title: nan
description: 介绍基础数学中 `nan` 命令的用途、语法和示例。
keywords: nan,Basic Maths,基础数学
businessId: Script-Commands_nan
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# nan

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns a `NaN` (Not a Number) according to IEEE-754. One way to determine if a variable contains a `NaN` is to test it against itself. `NaN == NaN` should always return FALSE (0).

**Syntax**
|Code| Function |
|:---|:---|
|`out = nan;`|Returns a `NaN` (Not a Number).|

**Example**
```msf
out = nan;
out_2 = nan;

out == out_2
```
Result:
```msf
val =
             0
```
**See also**
[`inf`](inf-zh.md)
