---
title: cumsum
description: Cumulative sum.
keywords: cumsum,Basic Maths,基础数学
businessId: Script-Commands_cumsum
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cumsum

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Cumulative sum.

**Syntax**
|Code| Function |
|:---|:---|
|`out = cumsum ( A );`|Computes the running or cumulative sum of a vector or matrix. The return object is a matrix the same size as input *A*. If A is a rectangular matrix, then the cumulative sum operation is performed over each column of the matrix respectively.|

**Example**

```msf

b = [1,2,3;4,5,6;7,8,9]
b_cusum = cumsum(b)
```
Result:
```msf
b =
             1             2             3
             4             5             6
             7             8             9
b_cusum =
             1             2             3
             5             7             9
            12            15            18
```

**See also**
[`cumprod`](cumprod.md), [`prod`](prod.md), [`sum`](sum.md)
