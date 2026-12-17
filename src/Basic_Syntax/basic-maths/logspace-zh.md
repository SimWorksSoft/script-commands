---
title: logspace
description: 介绍基础数学中 `logspace` 命令的用途、语法和示例。
keywords: logspace,Basic Maths,基础数学
businessId: Script-Commands_logspace
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# logspace

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
[`linspace`](linspace-zh.md)
