---
title: rem
description: Calculates the remainder of A / B.
keywords: rem,Basic Maths,基础数学
businessId: Script-Commands_rem
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rem

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`mod`](mod.md)
