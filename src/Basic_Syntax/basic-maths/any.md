---
title: any
description: Checks if any elements are non-zero.
keywords: any,Basic Maths,基础数学
businessId: Script-Commands_any
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# any

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Checks if any elements are non-zero.

**Syntax**
|Code| Function |
|:---|:---|
|`out = any(A);`|When A is a vector (row or column), returns 0 if any element of A is zero, otherwise returns 1. When A is a matrix, `any` function will operate on each column of A respectively, returning a row-vector of ones and zeros.|

**Example**
```msf
A = [1, 2, 0; 4, 0, 0];

out = any(A)

```
Result:
```msf
out =
             1             1             0
```

**See also**
[`all`](all.md)
