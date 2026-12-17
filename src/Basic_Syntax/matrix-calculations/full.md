---
title: full
description: Converts sparse storage to full (dense) storage.
keywords: full,Matrix Calculations,矩阵运算
businessId: Script-Commands_full
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# full

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts sparse storage to full (dense) storage.

`full` converts its argument from the sparse storage format to the full, or dense, storage format.

**Syntax**
|Code|Fucntion|
|:---|:---|
|`out = full( A );`|Converts its argument from the sparse storage format to the full, or dense, storage format.|

**Example**
```msf
d = [1, 1, 10; 2, 4, 20; 3, 1, 12; 5, 2, 13; 1, 4, 3]
s = spconvert(d)
f = full(s)
```

Result:
```msf
d =
             1             1            10
             2             4            20
             3             1            12
             5             2            13
             1             4             3
s =
 (1, 1)    	          10
 (1, 4)    	           3
 (2, 4)    	          20
 (3, 1)    	          12
 (5, 2)    	          13
f =
            10             0             0             3
             0             0             0            20
            12             0             0             0
             0             0             0             0
             0            13             0             0
```

**See also**
[`sparse`](sparse.md), [`spconvert`](spconvert.md)
