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
**描述**
检测值是否为 `NaN`。

**语法**
|代码|功能|
|:---|:---|
|`ut = isnan ( A )`|如果 A 为 `NaN`（非数字，Not A Number），`isnan` 返回 TRUE（1）。如果 A 是向量或矩阵，则逐元素执行检测，并返回与 A 大小相同的矩阵。在大多数计算机上，0/0 运算会产生 `NaN`。|

**示例**
```msf
a = [1, 2, 3; 4, 5, nan(); 7, 8, 9]
a_isnan = isnan(a)
```
结果：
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

**另见**
[`inf`](../basic-maths/inf-zh.md), [`isinf`](isinf-zh.md), [`finite`](finite-zh.md), [`nan`](../basic-maths/nan-zh.md)
