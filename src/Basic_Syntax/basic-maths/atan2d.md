---
title: atan2d
description: Computes the arc-tangent, the output argument's unit is degree.
keywords: atan2d,Basic Maths,基础数学
businessId: Script-Commands_atan2d
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# atan2d

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the arc-tangent, the output argument's unit is degree.

`atan2` takes two arguments, which are the y, and x values used to form the tangent. All the trigonometric functions use the C language math library functions, so details about the ranges and error conditions can be found by examining the appropriate manual pages on your system.

`atan2` does not operate on complex arguments.

**Syntax**
|Code| Function|
|:---|:---|
|`out = atan2d( y , x );`|Computes the arc-tangent of y / x , the output argument's unit is degree.|

**See also**
[`cosd`](cosd.md)
