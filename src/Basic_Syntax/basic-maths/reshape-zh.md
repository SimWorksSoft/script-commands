---
title: reshape
description: 介绍基础数学中 `reshape` 命令的用途、语法和示例。
keywords: reshape,Basic Maths,基础数学
businessId: Script-Commands_reshape
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# reshape

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
`reshape` 顾名思义，用于重塑输入矩阵的形状，使返回矩阵具有由后两个参数指定的行数和列数。如果新的行数与列数之积不等于原矩阵行数与列数之积，`reshape` 将不会重塑该矩阵。

**语法**
|代码|	功能|
|:---|:---|
|`B = reshape ( A, sz )`|返回由 *A* 按向量 *sz* 重塑后得到的新矩阵 *B*。|
|`out = reshape ( A, sz1, ... szN )`|返回由 *A* 按 *sz1, ... szN* 重塑后得到的新矩阵 *B*。|

**示例**
```msf
m = [7,8,9;1,2,3;4,5,6;7,8,9];

n1 = reshape(m,2,6);
n2 = reshape(m,[6,1,2]);

szn1 = size(n1)
szn2 = size(n2)
```

结果：
```msf
szn1 =
             2             6
szn2 =
             6             1             2
```
