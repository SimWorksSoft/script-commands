---
title: dot
description: 介绍用点号（`.`）访问变量属性的方法。
keywords: dot,Basic Maths,基础数学
businessId: Script-Commands_dot
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# dot

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Calculates the dot product of the input vectors or matrices.

**Syntax**
|Code| Function |
|:---|:---|
|`out = dot(A, B)`| *A*, *B* must be 3 \* n matrices. Calculates dot product between column vector *A(:,i)* and the corresponding column vector *B(:,i)*.|

**Example**

```msf
A = [1, 0; 0, 1; 0 , 0]
B = [1, 0; 0, 2; 0 , 0]

dot(A, B)

```

Result:

```msf
A =
             1             0
             0             1
             0             0
B =
             1             0
             0             2
             0             0
val =
             1             2

```
**See also**
[`cross`](cross-zh.md)
