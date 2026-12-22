---
title: pow
description: 介绍基础数学中 `pow` 命令的用途、语法和示例。
keywords: pow,Basic Maths,基础数学
businessId: Script-Commands_pow
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# pow

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算指定数字的幂。

**语法**
|代码| 功能 |
|:---|:---|
|`pow(base, exponent);`|计算输入数字 *base* 的幂。第二个输入数字为指数 *exponent*。|

**示例**
```msf
pow(2,3)
```

结果：
```msf
val =
             8
```

**另见**
[`sqrt`](sqrt-zh.md)
