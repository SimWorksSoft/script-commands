---
title: max
description: Returns the maximum value(s).
keywords: max,Basic Maths,基础数学
businessId: Script-Commands_max
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# max

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the maximum value(s).

**Syntax**
|Code|Function|
|:---|:---|
|`out = max(A);`|Returns the maximum value(s) contained in the matrix. If the input *A* is a vector, returns the maximum value of it. If the input *A* is a matrix, returns a row-vector containing the maximum values from each column of *A*.|
|`out = max(A, B);`|Returns a matrix the same size as matrix *A*. The matrices *A* and *B* must be the same size. The output matrix *out* contains the larger of the corresponding elements in A and B.|

*Note :*
When matrix elements are complex the absolute value is used for comparison purposes.

**Example**
```msf
b = [1, 3, -1; 3, 0.5, 6]
out = max(b)

```
Result:
```msf
b =
             1             3            -1
             3           0.5             6
out =
             3             3             6

```

**See also**
[`maxi`](maxi.md), [`min`](min.md), [`mini`](mini.md)
