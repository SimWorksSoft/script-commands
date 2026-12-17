---
title: min
description: Returns the minimum value(s) contained in the matrix.
keywords: min,Basic Maths,基础数学
businessId: Script-Commands_min
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# min

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the minimum value(s) contained in the matrix.

**Syntax**
|Code|Function|
|:---|:---|
|`out = min(A);`|Returns the minimum value(s) contained in the matrix. If the input *A* is a vector, returns the smallest value of it. If the input *A* is a matrix, returns a row-vector containing the minimum values from each column of *A*.|
|`out = min(A, B);`|Returns a matrix the same size as matrix *A*. The matrices *A* and *B* must be the same size. The output matrix *out* contains the smaller of the corresponding elements in A and B.|

*Note:*  
When matrix elements are complex the absolute value is used for comparison purposes.

**Example**
```msf
b = [1, 3, -1; 3, 0.5, 6]
out = min(b)

```
Result:
```msf
b =
             1             3            -1
             3           0.5             6
out =
             1           0.5            -1
```

**See also**
[`mini`](mini.md), [`max`](max.md), [`maxi`](maxi.md)
