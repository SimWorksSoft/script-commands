---
title: logspace
description: Generates a logarithmically spaced vector.
keywords: logspace,Basic Maths,基础数学
businessId: Script-Commands_logspace
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# logspace

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Generates a logarithmically spaced vector.

**Syntax**
|Code|Function|
|:---|:---|
|`out = logspace(L1, L2);`|Generates a vector containing 50  logarithmically  spaced points between decades $10^{L1}$ and $10^{L2}$.|
|`out = logspace(L1, L2, n);`|Generates a vector containing *n*  logarithmically  spaced points between decades $10^{L1}$ and $10^{L2}$.|

**Example**
```msf
L = logspace(1, 3, 1000);
```

**See also**
[`linspace`](linspace.md)
