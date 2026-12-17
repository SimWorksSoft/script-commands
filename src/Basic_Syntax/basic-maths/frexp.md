---
title: frexp
description: Converts floating-point number to fractional and integral components.
keywords: frexp,Basic Maths,基础数学
businessId: Script-Commands_frexp
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# frexp

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts floating-point number to fractional and integral components.

`frexp` returns a struct containing f (0.5 <= abs(f) <= 1) and exponent e, the input A can be represented:
$$A = f * 2^{e}$$

If A is zero, then both e and f are zero.

`frexp` operates on REAL matrices of any dimension.

**Syntax**
|Code| Function|
|:---|:---|
|`out = frexp( A );`|Returns a struct with elements f and e. `frexp` splits A into a normalized fraction which is returned in f and has the absolute value in the interval [0.5, 1.0], and a power of 2 which is returned in e.|

**Example**
```msf
out = frexp(5)

out.f*2.^out.e

```

Result:
```msf
out =
  struct with fields:
    e: 3
    f: 0.625
val =
             5
```

**See also**
[`ldexp`](ldexp.md)
