---
title: nan
description: Returns a NaN (Not a Number) according to IEEE-754. One way to determine if a variable contains a NaN is to test it against itself. NaN == NaN should always...
keywords: nan,Basic Maths,基础数学
businessId: Script-Commands_nan
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# nan

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns a `NaN` (Not a Number) according to IEEE-754. One way to determine if a variable contains a `NaN` is to test it against itself. `NaN == NaN` should always return FALSE (0).

**Syntax**
|Code| Function |
|:---|:---|
|`out = nan;`|Returns a `NaN` (Not a Number).|

**Example**
```msf
out = nan;
out_2 = nan;

out == out_2
```
Result:
```msf
val =
             0
```
**See also**
[`inf`](inf.md)
