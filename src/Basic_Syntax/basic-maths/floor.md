---
title: floor
description: Returns the largest integer not greater than the input argument. If the input argument is a matrix, then the floor operation is performed on an...
keywords: floor,Basic Maths,基础数学
businessId: Script-Commands_floor
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# floor

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the largest integer not greater than the input argument. If the input argument is a matrix, then the floor operation is performed on an element-by-element basis.

**Syntax**
|Code| Function |
|:---|:---|
|`out = floor(X);`|Returns the largest integer not greater than the input argument. If the input argument is a matrix, then the floor operation is performed on an element-by-element basis.|

**Example**
```msf
X = [-1.5, 2.3; 1.5 ,0]

out = floor(X)
```

Result:
```msf
X =
          -1.5           2.3
           1.5             0
out =
            -2             2
             1             0

```

**See also**
[`ceil`](ceil.md)
