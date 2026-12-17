---
title: hess
description: Finds the Hessenberg form of a matrix.
keywords: hess,Matrix Calculations,矩阵运算
businessId: Script-Commands_hess
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# hess

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Finds the Hessenberg form of a matrix.

Produces a unitary matrix P and a Hessenberg matrix H so that:
$$A = P * H * P^{'} \\ P^{'} * P = eye(size(P)) $$

**Syntax**
|Code|Function|
|:---|:---|
|`[P,H]=hess(A);`|Produces a unitary matrix P and a Hessenberg matrix H.|

**Example**

```msf
a = [2,3,1;45,3,5;8,9,6]
[p,h] = hess(a)

p*h*(p.')

p*p.'

```
Result:
```msf
a =
             2             3             1
            45             3             5
             8             9             6
p =
             1             0             0
             0  -0.984562508  -0.175033335
             0  -0.175033335   0.984562508

h =
             2   -3.12872086   0.459462504
   -45.7055795    5.50454763   -5.08808042
             0   -9.08808042    3.49545237
val =
             2             3             1
            45             3             5
             8             9             6
val =
             1             0             0
             0             1             0
             0             0             1
```
