---
title: int
description: 介绍基础数学中 `int` 命令的用途、语法和示例。
keywords: int,Basic Maths,基础数学
businessId: Script-Commands_int
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# int

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将输入转换为整数。

**语法**
|代码| 功能 |
|:---|:---|
|`out = int(X);`|将输入转换为整数。如果参数是矩阵，则逐元素执行取整操作。|

**示例**
```msf
b = 3.14159;
b_int = int(b)
```

结果：
```msf
b_int =
             3

```

**另见**
[`ceil`](ceil-zh.md), [`floor`](floor-zh.md)
