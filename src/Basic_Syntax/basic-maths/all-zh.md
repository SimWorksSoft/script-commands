---
title: all
description: 介绍基础数学中 `all` 命令的用途、语法和示例。
keywords: all,Basic Maths,基础数学
businessId: Script-Commands_all
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# all

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Checks if all elements are non-zero.

**Syntax**
|Code| Function |
|:---|:---|
|`out = all( A);`|When A is a vector (row or column), returns 1 if all elements of A are non-zeros, otherwise returns 0. When A is a matrix, `all` function will operate on each column of A respectively, returning a row-vector of ones and zeros.|

**Example**
```msf
A = [1, 2, 3; 4, 0, 5];

out = all(A)
```
Result:
```msf
out =
             1             0             1
```

**See also**
[`any`](any-zh.md)
