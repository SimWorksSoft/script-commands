---
title: flip
description: Reverses the order of elements in designated vector or matrix.
keywords: flip,Basic Maths,基础数学
businessId: Script-Commands_flip
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# flip

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Reverses the order of elements in designated vector or matrix.

**Syntax**
|Code| Function |
|:---|:---|
|`flip(V)`|Reverses the order of elements in designated vector *V*. If the input *V* is a matrix, flip operation will be performed on each column of matrix *V* respectively.|

**Example**

```msf
V = [1, 3, 5, 7, 3]

R = flip(V)

```

Result:
```msf
V =
             1             3             5             7             3
R =
             3             7             5             3             1

```

**See also**
[`sort`](sort.md), [`sort2`](sort2.md)
