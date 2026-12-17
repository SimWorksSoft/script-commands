---
title: finite
description: 介绍基本操作中 `finite` 命令的用途、语法和示例。
keywords: finite,Basic Operations,基本操作
businessId: Script-Commands_finite
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# finite

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Tests variable for finite values.

**Syntax**
|Code|Function|
|:---|:---|
|`out = finite( A );`|`finite` returns a matrix, the same size as the input (A), consisting of ones and zeros. The elements of the return matrix are 1 where the elements of A are finite, or zero where the elements of A are `Inf` or `NaN`.|

**Example**
```msf
a = [1, inf(), 3; 4, 5, 6; inf(), 8, nan()]
b = finite (a)
```
Result:
```msf
a =
             1           inf             3
             4             5             6
           inf             8           nan
b =
             1             0             1
             1             1             1
             0             1             0
```

**See also**
[`isinf`](isinf-zh.md), [`isnan`](isnan-zh.md)
