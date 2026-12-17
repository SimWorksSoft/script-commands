---
title: prod
description: Computes the product of the elements of A (if A is a vector). If A is a matrix, returns a row vector containing the products of each column.
keywords: prod,Basic Maths,基础数学
businessId: Script-Commands_prod
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# prod

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the product of the elements of A (if *A* is a vector). If A is a matrix, returns a row vector containing the products of each column.

**Syntax**
|Code| Function |
|:---|:---|
|`out = prod ( A );`|Computes the product of the elements of A (if *A* is a vector). If *A* is a matrix, returns a row vector containing the products of each column.|

**Example**
```msf
A = [1, 2; 3, 6]

b = prod(A)
```
Result:
```msf
A =
             1             2
             3             6
b =
             3            12

```
**See also**
[`mod`](mod.md), [`cumprod`](cumprod.md)
