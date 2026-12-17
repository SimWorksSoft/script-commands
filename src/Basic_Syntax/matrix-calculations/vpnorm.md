---
title: vpnorm
description: Computes the vector P norm.
keywords: vpnorm,Matrix Calculations,矩阵运算
businessId: Script-Commands_vpnorm
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# vpnorm

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the vector P norm.

`vpnorm` computes the vector P-norm of V. The second argument is required, and specifies the value of P.

**Syntax**
|Code| Function|
|:---|:---|
|`out = vpnorm ( V , P );`|`vpnorm` computes the vector P-norm of V. The second argument is required, and specifies the value of P.|

**Example**

```msf
# Cauchy Inequality
a = rand(3, 1);
b = rand(3, 1);

# D_InEql <= 0
D_InEql = dot(a, b) - vpnorm(a, 2)*vpnorm(b, 2)

# There exists a constant t > 0 such that d_i= t * c_i, (i = 1, 2, 3), so the inequality will be an equality.
c = rand(3, 1);
d = 2 * c;
D_Eql = dot(c, d) - vpnorm(c, 2)*vpnorm(d, 2)
```
Result:
```msf
D_InEql =
  -0.212200821
D_Eql =
-4.4408921e-16
```
