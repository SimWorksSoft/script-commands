---
title: real
description: 介绍基础数学中 `real` 命令的用途、语法和示例。
keywords: real,Basic Maths,基础数学
businessId: Script-Commands_real
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# real

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the real part of the input.

**Syntax**
|Code| Function |
|:---|:---|
|`out = real(A);`|Returns the real part of the input. If the argument is a matrix, then the real operation is performed on an element-by-element basis.|

**Example**
```msf
X = [1+2j, 1+3j; 2, 1-2j ]

out = real(X)

```

Result:
```msf
X =
              1 +           2i              1 +           3i
              2 +           0i              1 -           2i
out =
             1             1
             2             1

```

**See also**
[`conj`](conj-zh.md), [`imag`](imag-zh.md)
