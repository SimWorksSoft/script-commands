---
title: round
description: Returns the nearest integer value to its floating point input X as a double-precision floating point number.
keywords: round,Basic Maths,基础数学
businessId: Script-Commands_round
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# round

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the nearest integer value to its floating point input X as a double-precision floating point number. 

**Syntax**
|Code| Function |
|:---|:---|
|`out = round(X); `|Returns the nearest integer value to its floating point input X as a double-precision floating point number. The returned value is rounded according to the currently set machine rounding mode. If round-to-nearest is set and the difference between the function argument and the rounded result is exactly 0.5, then the result will be rounded to the nearest even integer.|

**Example**
```msf
A = rand(2, 3).*10

B = round(A)

```
Result:
```msf
A =
    2.07460493    9.58588481    5.36877036
    0.66318281    7.68718481    6.99025512
B =
             2            10             5
             1             8             7

```

**See also** 
[`floor`](floor.md), [`ceil`](ceil.md)
