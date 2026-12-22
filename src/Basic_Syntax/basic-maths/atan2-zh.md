---
title: atan2
description: 介绍基础数学中 `atan2` 命令的用途、语法和示例。
keywords: atan2,Basic Maths,基础数学
businessId: Script-Commands_atan2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# atan2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
计算反正切值。

`atan2` 函数接受两个参数，即用于构成正切值的 y 和 x。所有三角函数均调用 C 语言数学库函数，因此关于取值范围和错误条件的详细信息，请查阅系统对应的手册页。

`atan2` 不支持复数参数。

**语法**
|代码| 功能|
|:---|:---|
|`out = atan2( y , x );`|计算 *y/x* 的反正切值。|

**示例**
```msf
y = 1;
x = 2;
at = atan2(y, x)
```

结果：
```msf
at =
   0.463647609
```

**另见**
[`atan`](atan-zh.md)
