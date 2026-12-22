---
title: full
description: 介绍矩阵运算中 `full` 命令的用途、语法和示例。
keywords: full,Matrix Calculations,矩阵运算
businessId: Script-Commands_full
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# full

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将稀疏存储转换为满（稠密）存储。

`full` 将其参数从稀疏存储格式转换为满（或稠密）存储格式。

**语法**
|代码|功能|
|:---|:---|
|`out = full( A );`|将其参数从稀疏存储格式转换为满（或稠密）存储格式。|

**示例**
```msf
d = [1, 1, 10; 2, 4, 20; 3, 1, 12; 5, 2, 13; 1, 4, 3]
s = spconvert(d)
f = full(s)
```

结果：
```msf
d =
             1             1            10
             2             4            20
             3             1            12
             5             2            13
             1             4             3
s =
 (1, 1)    	          10
 (1, 4)    	           3
 (2, 4)    	          20
 (3, 1)    	          12
 (5, 2)    	          13
f =
            10             0             0             3
             0             0             0            20
            12             0             0             0
             0             0             0             0
             0            13             0             0
```

**另见**
[`sparse`](sparse-zh.md), [`spconvert`](spconvert-zh.md)
