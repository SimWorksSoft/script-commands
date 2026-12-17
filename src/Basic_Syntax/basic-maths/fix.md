---
title: fix
description: Rounds each element of matrix X to the nearest integer towards zero.
keywords: fix,Basic Maths,基础数学
businessId: Script-Commands_fix
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# fix

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Rounds each element of matrix X to the nearest integer towards zero.

**Syntax**
|Code| Function |
|:---|:---|
|`out = fix(X);`|Rounds each element of matrix X to the nearest integer towards zero.|

**Example**
```msf
X = [-1.5, 2.3; 1.5 ,0]

out = fix(X)
```
Result:
```msf
X =
          -1.5           2.3
           1.5             0
out =
            -1             2
             1             0

```

**See also**
[`ceil`](ceil.md), [`floor`](floor.md), [`round`](round.md), [`sign`](sign.md), [`abs`](abs.md)
