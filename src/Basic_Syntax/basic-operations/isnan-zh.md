---
title: isnan
description: 介绍基本操作中 `isnan` 命令的用途、语法和示例。
keywords: isnan,Basic Operations,基本操作
businessId: Script-Commands_isnan
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isnan

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Tests for `NaN` values.

**Syntax**
|Code|Function|
|:---|:---|
|`ut = isnan ( A )`|`isnan` returns TRUE (1) if A is a `NaN` (Not A Number). If A is a vector or a matrix the test is performed element by element, and a matrix the same size as A is returned. `NaNs` can be created by the 0/0 operation on most computers.|

**Example**
```msf
a = [1, 2, 3; 4, 5, nan(); 7, 8, 9]
a_isnan = isnan(a)
```
Result:
```msf 
a =
             1             2             3
             4             5           nan
             7             8             9
a_isnan =
             0             0             0
             0             0             1
             0             0             0
```

**See also**
[`inf`](../basic-maths/inf-zh.md), [`isinf`](isinf-zh.md), [`finite`](finite-zh.md), [`nan`](../basic-maths/nan-zh.md)
