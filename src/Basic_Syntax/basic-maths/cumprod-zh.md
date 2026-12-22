---
title: cumprod
description: 介绍基础数学中 `cumprod` 命令的用途、语法和示例。
keywords: cumprod,Basic Maths,基础数学
businessId: Script-Commands_cumprod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cumprod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
计算输入的累乘积。

**语法**
|代码| 功能 |
|:---|:---|
|`out = cumprod ( A );`|计算输入 *A* 的累乘积。如果输入为矩形矩阵，则分别对矩阵的每一列执行累乘运算。|

**示例**

```msf
a = 1:4 
b = cumprod (a) 
```

结果：
```msf
a =
             1             2             3             4
b =
             1             2             6            24
```

**另见**
[`cumsum`](cumsum-zh.md)
