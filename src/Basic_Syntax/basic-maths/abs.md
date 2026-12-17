---
title: abs
description: Computes the absolute value of real number or the modulus of complex number.
keywords: abs,Basic Maths,基础数学
businessId: Script-Commands_abs
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# abs

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`real`](real.md)
