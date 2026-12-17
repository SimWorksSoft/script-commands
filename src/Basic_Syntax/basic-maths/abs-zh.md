---
title: abs
description: 介绍基础数学中 `abs` 命令的用途、语法和示例。
keywords: abs,Basic Maths,基础数学
businessId: Script-Commands_abs
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# abs

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Computes the absolute value of real number or the modulus of complex number.

**Syntax**
|Code|Function|
|:---|:---|
|`m = abs(num);`|Computes the absolute value of real number or the modulus of complex number.|

**Example**
```msf
z = 3 + 4i;

m = abs(z)
```

Result:
```msf
m =
             5
```

**See also**
[`real`](real-zh.md)
