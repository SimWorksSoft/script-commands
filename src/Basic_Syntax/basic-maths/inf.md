---
title: inf
description: Returns a scalar whose value is infinity, according to IEEE-754. Unlike NAN, inf == inf should return TRUE (1).
keywords: inf,Basic Maths,基础数学
businessId: Script-Commands_inf
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# inf

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns a scalar whose value is infinity, according to IEEE-754. Unlike `NAN`, `inf == inf` should return TRUE (1).

**Syntax**
|Code| Function |
|:---|:---|
|`out = inf;`|Returns a scalar whose value is infinity.|

**Example**
```msf
inf_1 = inf;
inf_2 = inf;

inf_1 == inf_2
```
Result:
```msf
val =
             1
```

**See also**
[`nan`](nan.md)
