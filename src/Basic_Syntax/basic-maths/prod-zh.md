---
title: prod
description: 介绍基础数学中 `prod` 命令的用途、语法和示例。
keywords: prod,Basic Maths,基础数学
businessId: Script-Commands_prod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# prod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
[`mod`](mod-zh.md), [`cumprod`](cumprod-zh.md)
