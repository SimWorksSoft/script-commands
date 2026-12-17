---
title: imag
description: 介绍基础数学中 `imag` 命令的用途、语法和示例。
keywords: imag,Basic Maths,基础数学
businessId: Script-Commands_imag
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# imag

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the imaginary part of the input.

**Syntax**
|Code| Function |
|:---|:---|
|`out = imag(A);`|Returns the imaginary part of the input. If the argument is a matrix then the imag operation is performed on an element-by-element basis.|

**Example**

```msf
X = [1+2j, 1+3j; 2, 1-2j ]

out = imag(X)

```

Result:
```msf
X =
              1 +           2i              1 +           3i
              2 +           0i              1 -           2i
out =
             2             3
             0            -2

```
**See also**
[`real`](real-zh.md)
