---
title: any
description: 介绍基础数学中 `any` 命令的用途、语法和示例。
keywords: any,Basic Maths,基础数学
businessId: Script-Commands_any
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# any

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
检查是否存在非零元素。

**语法**
|代码| 功能 |
|:---|:---|
|`out = any(A);`|当 A 为向量（行向量或列向量）时，如果 A 的任意元素为零则返回 0，否则返回 1。当 A 为矩阵时，`any` 函数将分别对 A 的每一列进行操作，返回一个由 1 和 0 组成的行向量。|

**示例**
```msf
A = [1, 2, 0; 4, 0, 0];

out = any(A)

```

结果：
```msf
out =
             1             1             0
```

**另见**
[`all`](all-zh.md)
