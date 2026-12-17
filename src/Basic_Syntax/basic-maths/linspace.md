---
title: linspace
description: Generates a linearly spaced vector.
keywords: linspace,Basic Maths,基础数学
businessId: Script-Commands_linspace
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# linspace

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Generates a linearly spaced vector.

**Syntax**
|Code|Function|
|:---|:---|
|`ret = linspace ( s1 , s2 );`|Generates a vector containing 100 equally spaced points between *s1* and *s2* .|
|`ret = linspace ( s1, s2, n);`|Generates a vector containing  *n* equally spaced points between *s1* and *s2* .|

**Example**
Generates a vector containing  600 equally spaced points between $\pi$ and $2\pi$ .

```msf
L = linspace(pi, 2*pi, 600);
```

**See also**
[`logspace`](logspace.md)
