---
title: pow
description: 介绍基础数学中 `pow` 命令的用途、语法和示例。
keywords: pow,Basic Maths,基础数学
businessId: Script-Commands_pow
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# pow

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Calculates the power of a specified number.

**Syntax**
|Code| Function |
|:---|:---|
|`pow(base, exponent);`|Calculates the power of the input number *base*. The second input number is exponent.|

**Example**
```msf
pow(2,3)
```

Result:
```msf
val =
             8
```

**See also**
[`sqrt`](sqrt-zh.md)
