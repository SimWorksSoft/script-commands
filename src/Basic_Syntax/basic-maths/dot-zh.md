---
title: dot
description: 介绍用点号（`.`）访问变量属性的方法。
keywords: dot,Basic Maths,基础数学
businessId: Script-Commands_dot
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# dot

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
计算输入向量或矩阵的点积。

**语法**
|代码| 功能 |
|:---|:---|
|`out = dot(A, B)`|*A*、*B* 必须为 3 \* n 矩阵。计算列向量 *A(:,i)* 与对应列向量 *B(:,i)* 之间的点积。|

**示例**

```msf
A = [1, 0; 0, 1; 0 , 0]
B = [1, 0; 0, 2; 0 , 0]

dot(A, B)

```

结果：

```msf
A =
             1             0
             0             1
             0             0
B =
             1             0
             0             2
             0             0
val =
             1             2

```

**另见**
[`cross`](cross-zh.md)
