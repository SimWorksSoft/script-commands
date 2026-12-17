---
title: sort
description: Sorts array elements.
keywords: sort,Basic Maths,基础数学
businessId: Script-Commands_sort
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sort

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sorts array elements.

**Syntax**
|Code| Function|
|:---|:---|
|`[val,ind] = sort(A)`|If *A* is a vector (either row or column), then *val* and *ind* are sorted values and indices. If *A* is a matrix (m > 2), the sort operation will be performed on each column of *A* respectively, then *val* is the sorted columns of *A*, and *ind* is the sorted indices of *A*. Numerical matrices are sorted in ascending numerical value. Complex matrices are sorted by absolute value. String matrices are sorted alphabetically (using `strcmp()`).|

**Example**
```msf
  m=[2,54,78,1,34,78,99,55];
  [val,ind] = sort(m);
```
Result:
```msf
 val =
             1             2            34            54            55            78            78            99

ind =
             4             1             5             2             8             6             3             7
  ```
