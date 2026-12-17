---
title: isnan
description: Tests for NaN values.
keywords: isnan,Basic Operations,基本操作
businessId: Script-Commands_isnan
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isnan

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Tests for NaN values.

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
[`inf`](../basic-maths/inf.md), [`isinf`](isinf.md), [`finite`](finite.md), [`nan`](../basic-maths/nan.md)
