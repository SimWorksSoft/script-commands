---
title: svd
description: Singular Value Decomposition.
keywords: svd,Matrix Calculations,矩阵运算
businessId: Script-Commands_svd
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# svd

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Singular Value Decomposition.

The output is a struct containing the three afore-mentioned objects (u, sigma, v).  Various forms of the right and left singular vectors can be computed, depending upon the value of the second, optional, string argument. 

**Syntax**
|Code| Function|
|:---|:---|
|`[u,sigma,v]=svd(A)`|Computes the singular values of the input matrix A, along with the right and left singular vectors in their minimal form. Where, A = U * sigma* V'.|
|`[u, sigma, v]=svd(A, 'TYPE');`|Computes the singular vectors in designated form. 'TYPE' can be *'S'* (a minimal version of U, and V are returned, this is the default), *'A'* (the full U, and V are returned) or *'N'* (U and V are not computed, empty U and V are returned).|

**Example**

```msf
A = [0.96, 1.72; 2.28, 0.96];
[u,sigma,v] = svd(A)
```
Result:
```msf
u =
          -0.6          -0.8
          -0.8           0.6

sigma =
             3             0
             0             1

v =
          -0.8           0.6
          -0.6          -0.8
```
