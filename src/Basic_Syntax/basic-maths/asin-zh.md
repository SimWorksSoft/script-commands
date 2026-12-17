---
title: asin
description: 介绍基础数学中 `asin` 命令的用途、语法和示例。
keywords: asin,Basic Maths,基础数学
businessId: Script-Commands_asin
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# asin

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Computes the arc-sin.

The trigonometric functions use the C language math library functions, so details about the ranges and error conditions can be found by examining the appropriate manual pages on your system.

**Syntax**
|Code| Function|
|:---|:---|
|`out = asin(A);`|Computes the arc-sin.|

**Example**
```msf
out = asin(0.5)

```
Result:
```msf
out =
   0.523598776
```
**See also**
[`acos`](acos-zh.md)
