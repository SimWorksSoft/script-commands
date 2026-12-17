---
title: conj
description: Complex conjugate.
keywords: conj,Basic Maths,基础数学
businessId: Script-Commands_conj
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# conj

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Complex conjugate.

**Syntax**
|Code| Function |
|:---|:---|
|`out = conj ( A );`|Returns the complex conjugate of its input argument. For matrix argument, the complex conjugate operation is performed element by element.|

**Example**
```msf
b = [1+2j, 3+4j; 5, 6-7j]

out = conj(b)
```
Result:
```msf 
b =
              1 +           2i              3 +           4i
              5 +           0i              6 -           7i
out =
              1 -           2i              3 -           4i
              5 +          -0i              6 +           7i
```

**See also**
[`imag`](imag.md)
