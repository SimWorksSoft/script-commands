---
title: ndgrid
description: Generates rectangular grid in N-D space.
keywords: ndgrid,Basic Maths,基础数学
businessId: Script-Commands_ndgrid
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ndgrid

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description** 
Generates rectangular grid in N-D space.

**Syntax**
|Code| Function|
|:---|:---|
|`[X1,X2,...,Xn]=ndgrid(x1,x2,...,xn)`|Generates N-D rectangular grid using vectors *x1, x2, ..., xn*.|
| `[X1,X2,...,Xn] = ndgrid(xg)`|Specifies a single grid vector *xg* to use for all dimensions. The number of output arguments you specify determines the dimensionality n of the output.|

**Example**
Example 1: Create 2-D Grid
code: 

```msf
[X, Y] = ndgrid(1:2:19,2:2:12);
```

Result:

```msf
>X
X =
             1             1             1             1             1             1
             3             3             3             3             3             3
             5             5             5             5             5             5
             7             7             7             7             7             7
             9             9             9             9             9             9
            11            11            11            11            11            11
            13            13            13            13            13            13
            15            15            15            15            15            15
            17            17            17            17            17            17
            19            19            19            19            19            19
>Y
Y =
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
             2             4             6             8            10            12
```

Example 2: xg — Grid vector for all dimensions 
code:
```msf
[a, b] = ndgrid([1,2,3]);  # same as [a, b] = ndgrid([1,2,3],[1,2,3]);
```
Result : 

```msf
>a
a =
             1             1             1
             2             2             2
             3             3             3
>b
b =
             1             2             3
             1             2             3
             1             2             3

```

**See also**
[`meshgrid`](meshgrid.md)
