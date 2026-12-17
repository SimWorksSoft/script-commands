---
title: mod
description: Returns the floating point remainder of the division of A by B.
keywords: mod,Basic Maths,基础数学
businessId: Script-Commands_mod
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# mod

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the floating point remainder of the division of A by B. 

`mod(A, B)` returns A if B is zero or A/B would overflow, otherwise returns the number F with the same sign as B, such that A = k * B + F for some integer k, and |F| < |B|.

When the arguments for `mod` are two matrices, then an element-by-element mod operation is performed. `mod` works on complex number also.

`mod(x,y)` is equivalent to:

$$mod(x,y) = x - y * floor(x/y)$$

The `mod` function follows the convention that `mod(x,0)` returns x.

**Syntax**
|Code| Function |
|:---|:---|
|`out = mod(A, B);`|Returns the floating point remainder of the division of A by B.|

**Example**
```msf
x = 10;
y = 3;

z = mod(x, y)

```
Result:
```msf
z =
             1
```

**See also**
[`rem`](rem.md)
