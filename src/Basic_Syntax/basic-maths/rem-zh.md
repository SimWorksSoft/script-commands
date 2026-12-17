---
title: rem
description: 介绍基础数学中 `rem` 命令的用途、语法和示例。
keywords: rem,Basic Maths,基础数学
businessId: Script-Commands_rem
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rem

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Calculates the remainder of A / B.

*Note:*
The `mod( A, B )` is equivalent to `rem( A, B)`. `mod` is a built-in function, and is much faster when operating on matrices. `rem` is provided mostly for MATLAB compatibility.

**Syntax**
|Code| Function |
|:---|:---|
|`out = rem(A, B);`|Calculates the remainder of A / B.|

**Example**
```msf
x = 10;
y = 3;

z = rem(x, y)

```
Result:
```msf
z =
             1
```

**See also** 
[`mod`](mod-zh.md)
