---
title: czt1d
description: Computes the 1D chirped z-transform(or inverse chirped z-transform) for the defined signal.
keywords: czt1d,Advanced Maths,高等数学
businessId: Script-Commands_czt1d
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# czt1d

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Computes the 1D chirped z-transform(or inverse chirped z-transform) for the defined signal.

**Syntax**
|Code|Function|
|:---|:---|
|`czt1d(x_t, t, omega, type);`|If *type* is 0, calculates the 1D chirped z-transform of time signal *x_t* at each desired angular frequency *omega* . The input signal *x_t* is a function of the independent variable *t* (usually time) and *omega* is angular frequency in frequency domain. If *type* is not 0, iczt(inverse chirped z-transform) will be operated.|

**See also**
[`czt`](czt.md)
