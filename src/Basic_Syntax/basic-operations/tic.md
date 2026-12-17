---
title: tic
description: Starts the timer.
keywords: tic,Basic Operations,基本操作
businessId: Script-Commands_tic
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# tic

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Starts the timer.

**Syntax**
|Code| Function|
|:---|:---|
|`tic( )`|Internally marks the time at which it was invoked. To measure elapsed time, use `tic` in conjunction with `toc`.|

**Example**

```msf
tic();
a = rand(100,100);
eig(a);
toc()
```

The above would measure the time spent generating the 100x100 random matrix, and calculating the eigenvectors and eigenvalues.

**See also**
[`toc`](toc.md)
