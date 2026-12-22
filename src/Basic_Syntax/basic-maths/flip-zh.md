---
title: flip
description: 介绍基础数学中 `flip` 命令的用途、语法和示例。
keywords: flip,Basic Maths,基础数学
businessId: Script-Commands_flip
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# flip

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
反转指定向量或矩阵中元素的顺序。

**语法**
|代码| 功能 |
|:---|:---|
|`flip(V)`|反转指定向量 *V* 中元素的顺序。如果输入 *V* 是矩阵，则分别对矩阵 *V* 的每一列执行反转操作。|

**示例**

```msf
V = [1, 3, 5, 7, 3]

R = flip(V)

```

结果：
```msf
V =
             1             3             5             7             3
R =
             3             7             5             3             1

```

**另见**
[`sort`](sort-zh.md), [`sort2`](sort2-zh.md)
