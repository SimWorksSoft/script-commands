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
**描述**
检测变量是否为有限值。

**语法**
|代码|功能|
|:---|:---|
|`out = finite( A );`|`finite` 返回一个与输入（A）大小相同、由 1 和 0 组成的矩阵。当 A 中对应元素为有限值时，返回矩阵的对应元素为 1；当 A 中对应元素为 `Inf` 或 `NaN` 时，返回矩阵的对应元素为 0。|

**示例**
```msf
a = [1, inf(), 3; 4, 5, 6; inf(), 8, nan()]
b = finite (a)
```
结果：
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

**另见**
[`isinf`](isinf-zh.md), [`isnan`](isnan-zh.md)
