---
title: isinf
description: 介绍基本操作中 `isinf` 命令的用途、语法和示例。
keywords: isinf,Basic Operations,基本操作
businessId: Script-Commands_isinf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isinf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Tests for values of infinity.

**Syntax**
|Code|Function|
|:---|:---|
|`out = isinf ( A )`|`isinf` returns TRUE (1) if A is Infinity (according to IEEE-754). If A is a vector or a matrix the test is performed element-by-element, and a matrix the same size as A is returned. `Infs` can usually be created by attempting to divide by zero, or using the builtin `inf` function.|

**Example**

```msf
a = [1, 2, 3; 4, 5, inf(); 7, 8, 9]
a_isinf = isinf(a)

```
Result:
```msf
a =
             1             2             3
             4             5           inf
             7             8             9
a_isinf =
             0             0             0
             0             0             1
             0             0             0
```

**See also**
[`isnan`](isnan-zh.md), [`finite`](finite-zh.md)
