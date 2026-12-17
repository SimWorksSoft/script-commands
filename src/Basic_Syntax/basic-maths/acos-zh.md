---
title: acos
description: 介绍基础数学中 `acos` 命令的用途、语法和示例。
keywords: acos,Basic Maths,基础数学
businessId: Script-Commands_acos
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# acos

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Computes the arc-cosine.

The trigonometric functions are scalar functions. The return value is the result of the trigonometric operation performed on the input, element by element.

All the trigonometric functions use the C language math library functions, so details about the ranges and error conditions can be found by examining the appropriate manual pages on your system.

**Syntax**
|Code| Function|
|:---|:---|
|`out = acos( A );`|Computes the arc-cosine.|

**Example**
```msf
out = acos(0.5)

```
Result:
```msf
out =
    1.04719755
```

**See also**
[`asin`](asin-zh.md)
