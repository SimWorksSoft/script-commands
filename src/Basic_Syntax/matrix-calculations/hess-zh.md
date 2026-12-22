---
title: hess
description: 介绍矩阵运算中 `hess` 命令的用途、语法和示例。
keywords: hess,Matrix Calculations,矩阵运算
businessId: Script-Commands_hess
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# hess

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
求矩阵的 Hessenberg 形式。

生成一个酉矩阵 P 和一个 Hessenberg 矩阵 H，使得：
$$A = P * H * P^{'} \\ P^{'} * P = eye(size(P)) $$

**语法**
|代码|功能|
|:---|:---|
|`[P,H]=hess(A);`|生成一个酉矩阵 P 和一个 Hessenberg 矩阵 H。|

**示例**

```msf
a = [2,3,1;45,3,5;8,9,6]
[p,h] = hess(a)

p*h*(p.')

p*p.'

```
结果：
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
