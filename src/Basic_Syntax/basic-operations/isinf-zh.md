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
**描述**
检测值是否为无穷大。

**语法**
|代码|功能|
|:---|:---|
|`out = isinf ( A )`|如果 A 为无穷大（符合 IEEE-754 标准），`isinf` 返回 TRUE（1）。如果 A 是向量或矩阵，则逐元素执行检测，并返回与 A 大小相同的矩阵。`Inf` 通常可通过除以零或使用内置的 `inf` 函数产生。|

**示例**

```msf
a = [1, 2, 3; 4, 5, inf(); 7, 8, 9]
a_isinf = isinf(a)

```
结果：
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

**另见**
[`isnan`](isnan-zh.md), [`finite`](finite-zh.md)
