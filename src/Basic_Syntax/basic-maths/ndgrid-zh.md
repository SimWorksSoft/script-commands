---
title: ndgrid
description: 介绍基础数学中 `ndgrid` 命令的用途、语法和示例。
keywords: ndgrid,Basic Maths,基础数学
businessId: Script-Commands_ndgrid
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ndgrid

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述** 
在 N 维空间中生成矩形网格。

**语法**
|代码| 功能|
|:---|:---|
|`[X1,X2,...,Xn]=ndgrid(x1,x2,...,xn)`|使用向量 *x1, x2, ..., xn* 生成 N 维矩形网格。|
| `[X1,X2,...,Xn] = ndgrid(xg)`|指定单个网格向量 *xg* 用于所有维度。指定的输出参数数量决定了输出的维度 n。|

**示例**
示例 1：创建二维网格
代码：

```msf
[X, Y] = ndgrid(1:2:19,2:2:12);
```

结果：

```msf
>X
X =
             1             1             1             1             1             1
             3             3             3             3             3             3
             5             5             5             5             5             5
             7             7             7             7             7             7
             9             9             9             9             9             9
            11            11            11            11            11            11
            13            13            13            13            13            13
            15            15            15            15            15            15
            17            17            17            17            17            17
            19            19            19            19            19            19
>Y
Y =
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
```

示例 2：xg — 用于所有维度的网格向量
代码：
```msf
[a, b] = ndgrid([1,2,3]);  # same as [a, b] = ndgrid([1,2,3],[1,2,3]);
```
结果：

```msf
>a
a =
             1             1             1
             2             2             2
             3             3             3
>b
b =
             1             2             3
             1             2             3
             1             2             3

```

**另见**
[`meshgrid`](meshgrid-zh.md)
